"use client";

import React, { useEffect, useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CheckCircle, Eraser, FloppyDisk, SpeakerHigh } from "@phosphor-icons/react";
import { speakText } from "@/lib/speech";
import { audioService } from "@/lib/audio-service";
import { Button3D } from "@/components/ui/Button3D";
import { FlagSvg } from "@/components/ui/FlagSvg";
import { PageBackHeader } from "@/components/layout/PageBackHeader";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";
import { Skeleton } from "@/components/ui/Skeleton";

interface KanaChar {
  id: string;
  glyph: string;
  name: string;
  romanization: string;
  pronunciationTip: string;
  category: "HIRAGANA" | "KATAKANA";
  strokeOrderJson?: { count?: number } | null;
  practiceCount: number;
}

function SimpleTracingPad({ glyph }: { glyph: string }) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const drawing = useRef(false);

  const clear = () => {
    const c = ref.current;
    if (!c) return;
    c.getContext("2d")?.clearRect(0, 0, c.width, c.height);
  };

  useEffect(() => {
    clear();
  }, [glyph]);

  const pt = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = ref.current!;
    const r = c.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * c.width,
      y: ((e.clientY - r.top) / r.height) * c.height,
    };
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative h-52 w-52 overflow-hidden rounded-2xl border-2 border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
        <span className="pointer-events-none absolute inset-0 flex select-none items-center justify-center font-japanese text-[120px] text-slate-200 dark:text-slate-700">
          {glyph}
        </span>
        <canvas
          ref={ref}
          width={208}
          height={208}
          onPointerDown={(e) => {
            ref.current?.setPointerCapture(e.pointerId);
            const ctx = ref.current?.getContext("2d");
            if (!ctx) return;
            const { x, y } = pt(e);
            drawing.current = true;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.strokeStyle = "#E11D48";
            ctx.lineWidth = 9;
            ctx.lineCap = "round";
          }}
          onPointerMove={(e) => {
            if (!drawing.current) return;
            const ctx = ref.current?.getContext("2d");
            if (!ctx) return;
            const { x, y } = pt(e);
            ctx.lineTo(x, y);
            ctx.stroke();
          }}
          onPointerUp={() => {
            drawing.current = false;
          }}
          className="relative z-10 h-full w-full cursor-crosshair touch-none"
        />
      </div>
      <Button3D variant="secondary" size="sm" onClick={clear}>
        <Eraser size={15} weight="bold" /> Hapus Kanvas
      </Button3D>
    </div>
  );
}

export default function KanaStudioPage() {
  const queryClient = useQueryClient();
  const [selected, setSelected] = useState<KanaChar | null>(null);
  const [saving, setSaving] = useState(false);

  const { data, isLoading } = useQuery<{ items: KanaChar[] }>({
    queryKey: ["scripts", "ja"],
    queryFn: async () => {
      const res = await fetch("/api/scripts/ja");
      const json = await res.json();
      return json.data;
    },
  });

  const items = data?.items ?? [];
  const active = selected ?? items[0] ?? null;

  const hiragana = items.filter((i) => i.category === "HIRAGANA");
  const katakana = items.filter((i) => i.category === "KATAKANA");
  const practicedTotal = items.filter((i) => i.practiceCount > 0).length;
  const pct = items.length > 0 ? Math.round((practicedTotal / items.length) * 100) : 0;

  const saveProgress = async (char: KanaChar) => {
    setSaving(true);
    try {
      const res = await fetch("/api/scripts/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          characterId: char.id,
          strokeCount: char.strokeOrderJson?.count ?? 2,
        }),
      });
      if (res.ok) {
        audioService.playSuccess();
      }
      queryClient.invalidateQueries({ queryKey: ["scripts", "ja"] });
      queryClient.invalidateQueries({ queryKey: ["me"] });
    } finally {
      setSaving(false);
    }
  };

  if (isLoading) return <Skeleton className="h-80 w-full" />;

  const renderGrid = (list: KanaChar[]) => (
    <div className="grid grid-cols-5 gap-2.5">
      {list.map((k) => (
        <button
          key={k.id}
          type="button"
          onClick={() => {
            audioService.playPop();
            setSelected(k);
            speakText(k.glyph, { lang: "ja-JP" });
          }}
          className={`relative flex min-h-[72px] flex-col items-center justify-center rounded-2xl border-2 border-b-4 p-2 transition ${
            active?.id === k.id
              ? "border-rose-600 bg-rose-50 dark:bg-rose-950/50"
              : "border-slate-200 bg-[var(--bg-surface)] hover:border-rose-300 dark:border-slate-700"
          }`}
        >
          {k.practiceCount > 0 && (
            <CheckCircle
              size={14}
              weight="fill"
              className="absolute right-1.5 top-1.5 text-emerald-500"
            />
          )}
          <span className="font-japanese text-2xl font-bold text-slate-900 dark:text-white">
            {k.glyph}
          </span>
          <span className="font-mono text-xs font-semibold text-slate-500">
            {k.romanization}
          </span>
        </button>
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      <PageBackHeader
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Kurikulum", href: "/curriculum/ja" },
          { label: "Kana Studio" },
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <FlagSvg code="ja" className="h-6 w-9" />
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">
              Kana Studio ({items.length} Karakter Lengkap)
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Kuasai seluruh 46 Hiragana &amp; 46 Katakana Gojuon dengan audio native ja-JP dan kanvas tracing.
            </p>
          </div>
        </div>

        <div className="min-w-[200px] rounded-2xl border-2 border-slate-200/90 bg-white px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-extrabold text-slate-700 dark:text-slate-200">
            <span>Progres Latihan</span>
            <span className="text-rose-600 dark:text-rose-400">
              {practicedTotal} / {items.length} ({pct}%)
            </span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-rose-500 transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_290px]">
        <Tabs defaultValue="hiragana">
          <TabsList>
            <TabsTrigger value="hiragana">Hiragana ({hiragana.length})</TabsTrigger>
            <TabsTrigger value="katakana">Katakana ({katakana.length})</TabsTrigger>
          </TabsList>
          <TabsContent value="hiragana">{renderGrid(hiragana)}</TabsContent>
          <TabsContent value="katakana">{renderGrid(katakana)}</TabsContent>
        </Tabs>

        {active && (
          <div className="sticky top-20 flex flex-col items-center rounded-3xl border-2 border-slate-200 bg-[var(--bg-surface)] p-5 text-center dark:border-slate-700">
            <h2 className="text-sm font-extrabold text-rose-600 dark:text-rose-400">
              {active.name} ({active.romanization})
            </h2>
            {active.strokeOrderJson?.count && (
              <span className="mt-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-bold text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                {active.strokeOrderJson.count} goresan
              </span>
            )}
            <p className="my-2 text-xs text-slate-600 dark:text-slate-300">
              {active.pronunciationTip}
            </p>
            <SimpleTracingPad glyph={active.glyph} />
            <div className="mt-4 flex w-full flex-col gap-2">
              <Button3D
                fullWidth
                size="sm"
                onClick={() => speakText(active.glyph, { lang: "ja-JP" })}
              >
                <SpeakerHigh size={16} weight="fill" /> Putar Suara (ja-JP)
              </Button3D>
              <Button3D
                variant="success"
                fullWidth
                size="sm"
                disabled={saving}
                onClick={() => saveProgress(active)}
              >
                <FloppyDisk size={16} weight="bold" /> Simpan Progres (+5 XP)
              </Button3D>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
