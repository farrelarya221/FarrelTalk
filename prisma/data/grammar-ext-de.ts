import type { GrammarSeedItem } from "./types";

export const DE_GRAMMAR_EXT: GrammarSeedItem[] = [
  // =========================================================================
  // CEFR_A1 (tambahan 3 -> total 6 bersama 3 grammar lama)
  // =========================================================================
  {
    levelCode: "CEFR_A1",
    slug: "de-a1-verbkonjugation-praesens",
    order: 10,
    pattern: "ich -e | du -st | er/sie/es -t | wir/sie/Sie -en | ihr -t",
    title: "Konjugasi Kata Kerja Bentuk Sekarang (Präsens)",
    summary:
      "Dalam bahasa Jerman, akhiran kata kerja berubah mengikuti subjek kalimat dengan mengambil akar kata (Infinitiv tanpa -en/-n) lalu menambahkan akhiran tetap. Beberapa kata kerja kuat mengalami perubahan vokal pada subjek du dan er/sie/es (misalnya sprechen → du sprichst, fahren → er fährt). Bentuk Präsens dipakai baik untuk kebiasaan, fakta saat ini, maupun rencana dekat yang disertai keterangan waktu.",
    examplesJson: [
      {
        native: "Ich wohne in Bandung, aber meine Schwester wohnt in Berlin.",
        reading: "ikh wo-ne in ban-dung, a-ber mai-ne sywes-ter wont in ber-lin",
        translation: "Saya tinggal di Bandung, tetapi kakak perempuan saya tinggal di Berlin.",
      },
      {
        native: "Sprichst du schon Deutsch oder lernst du erst seit Kurzem?",
        reading: "syprikhst du syon doitsy o-der lernst du erst zait kur-tsem?",
        translation: "Apakah kamu sudah bisa berbahasa Jerman atau baru belajar belakangan ini?",
      },
      {
        native: "Der Zug fährt pünktlich um acht Uhr ab.",
        reading: "der tsuk fert pynkt-likh um akht ur ap",
        translation: "Kereta berangkat tepat pukul delapan.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih bentuk konjugasi yang benar untuk 'sprechen' dengan subjek 'er':",
        options: ["er sprecht", "er spricht", "er sprechen"],
        correctIndex: 1,
        explanation:
          "'sprechen' adalah kata kerja kuat dengan perubahan vokal e → i pada subjek du dan er/sie/es, sehingga menjadi 'er spricht'.",
      },
      {
        question: "Lengkapi kalimat berikut: '___ ihr heute Abend Zeit für ein Treffen?'",
        options: ["Habt", "Haben", "Hast"],
        correctIndex: 0,
        explanation:
          "Subjek 'ihr' (kalian) selalu memakai akhiran -t, sehingga bentuk 'haben' untuk 'ihr' adalah 'habt'.",
      },
    ],
  },
  {
    levelCode: "CEFR_A1",
    slug: "de-a1-modalverben-satzklammer",
    order: 11,
    pattern: "Subjek + Modalverb (Posisi 2) + ... + Infinitiv (di Akhir)",
    title: "Kata Kerja Modal & Kurung Kalimat (Modalverben)",
    summary:
      "Enam kata kerja modal utama (können, müssen, wollen, dürfen, sollen, mögen/möchten) menyatakan kemampuan, keharusan, keinginan, atau izin. Modalverb selalu dikonjugasikan di posisi ke-2, sedangkan kata kerja utama tetap dalam bentuk dasar (Infinitiv) di ujung kalimat membentuk kurung kalimat (Satzklammer). Perhatikan bahwa bentuk ich dan er/sie/es pada Modalverb selalu identik dan tidak memakai akhiran -e atau -t.",
    examplesJson: [
      {
        native: "Ich muss morgen früh meinen Reisepass abholen.",
        reading: "ikh mus mor-gen fry mai-nen rai-ze-pas ap-ho-len",
        translation: "Saya harus mengambil paspor saya besok pagi.",
      },
      {
        native: "Hier darf man leider nicht fotografieren.",
        reading: "hir darf man lai-der nikht fo-to-gra-fi-ren",
        translation: "Di sini sayangnya tidak boleh mengambil foto.",
      },
      {
        native: "Kannst du mir bitte beim Umzug helfen?",
        reading: "kanst du mir bi-te baim um-tsuk hel-fen?",
        translation: "Bisakah kamu menolong saya pindahan?",
      },
    ],
    quickChecksJson: [
      {
        question: "Manakah susunan kalimat Modalverb yang tepat?",
        options: [
          "Er kann sehr gut sprechen Deutsch.",
          "Er kann sehr gut Deutsch sprechen.",
          "Er sehr gut Deutsch sprechen kann.",
        ],
        correctIndex: 1,
        explanation:
          "Modalverb terkonjugasi ('kann') berada di posisi ke-2 dan kata kerja Infinitiv ('sprechen') wajib di posisi paling akhir.",
      },
      {
        question: "Lengkapi kalimat izin berikut: 'Entschuldigung, ___ ich hier kurz sitzen?'",
        options: ["darf", "darfe", "dürfe"],
        correctIndex: 0,
        explanation:
          "Untuk subjek 'ich', bentuk Präsens dari 'dürfen' adalah 'darf' (sama dengan bentuk 'er/sie/es').",
      },
    ],
  },
  {
    levelCode: "CEFR_A1",
    slug: "de-a1-negation-nicht-kein",
    order: 12,
    pattern: "kein/keine/keinen + Nomen | Subjek + Verb + ... + nicht",
    title: "Kalimat Negatif dengan nicht dan kein",
    summary:
      "Bahasa Jerman membedakan dua kata penyangkal utama: 'kein' digunakan khusus untuk menyangkal kata benda yang tidak memiliki artikel atau memakai artikel tak tentu (ein/eine), dan berubah mengikuti gender serta kasus (keinen Kaffee, keine Zeit). Sementara itu, 'nicht' menyangkal kata kerja, kata sifat, kata keterangan, nama diri, atau kata benda dengan artikel tentu (der/die/das) maupun posesif (mein/dein).",
    examplesJson: [
      {
        native: "Ich habe heute leider keine Zeit für ein Treffen.",
        reading: "ikh ha-be hoi-te lai-der kai-ne tsait fyr ain tre-fen",
        translation: "Hari ini saya sayangnya tidak punya waktu untuk bertemu.",
      },
      {
        native: "Er trinkt keinen Kaffee, sondern lieber grünen Tee.",
        reading: "er tringkt kai-nen ka-fe, zon-dern li-ber gry-nen te",
        translation: "Ia tidak minum kopi, melainkan lebih suka teh hijau.",
      },
      {
        native: "Das Wetter ist heute nicht warm, und ich fahre nicht nach Köln.",
        reading: "das we-ter ist hoi-te nikht warm, unt ikh fa-re nikht nakh koeln",
        translation: "Cuaca hari ini tidak hangat, dan saya tidak pergi ke Köln.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih penyangkal yang tepat (der Hunger = maskulin): 'Danke, ich habe ___ Hunger.'",
        options: ["nicht", "kein", "keinen"],
        correctIndex: 2,
        explanation:
          "'Hunger' adalah kata benda maskulin tanpa artikel sebagai objek Akkusativ dari 'haben', sehingga wajib memakai 'keinen'.",
      },
      {
        question: "Manakah kalimat penyangkalan yang benar?",
        options: [
          "Das ist kein mein Buch.",
          "Das ist nicht mein Buch.",
          "Das ist keine mein Buch.",
        ],
        correctIndex: 1,
        explanation:
          "Kata benda yang didahului artikel posesif ('mein Buch') disangkal dengan 'nicht', bukan 'kein'.",
      },
    ],
  },

  // =========================================================================
  // CEFR_A2 (tambahan 5 -> total 6 bersama 1 grammar lama)
  // =========================================================================
  {
    levelCode: "CEFR_A2",
    slug: "de-a2-dativ-objekt-praepositionen",
    order: 20,
    pattern: "der/das → dem | die → der | Plural → den (+ Nomen -n)",
    title: "Kasus Dativ (Objek Tidak Langsung & Preposisi Dativ)",
    summary:
      "Kasus Dativ menandai penerima tindakan (objek tidak langsung, menjawab 'Wem?'), objek setelah kata kerja khusus Dativ (helfen, danken, gefallen, gehören, passen), serta objek setelah preposisi Dativ tetap (aus, bei, mit, nach, seit, von, zu). Pada jamak (Plural) Dativ, kata benda juga mendapat akhiran tambahan -n jika belum berakhiran -n atau -s (mit den Kindern).",
    examplesJson: [
      {
        native: "Ich danke dem Lehrer für seine geduldige Hilfe.",
        reading: "ikh dang-ke dem le-rer fyr zai-ne ge-dul-di-ge hil-fe",
        translation: "Saya berterima kasih kepada guru (pria) itu atas bantuannya yang sabar.",
      },
      {
        native: "Jeden Morgen fahre ich mit der U-Bahn zur Arbeit.",
        reading: "ye-den mor-gen fa-re ikh mit der u-baan tsur ar-bait",
        translation: "Setiap pagi saya naik kereta bawah tanah menuju tempat kerja.",
      },
      {
        native: "Die neue Wohnung gefällt den Kindern sehr gut.",
        reading: "di noi-e wo-nung ge-felt den kin-dern zer gut",
        translation: "Apartemen baru itu sangat disukai oleh anak-anak.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi kalimat Dativ (die Kollegin = feminin): 'Ich helfe ___ Kollegin beim Bericht.'",
        options: ["die", "den", "der"],
        correctIndex: 2,
        explanation:
          "Kata kerja 'helfen' selalu menuntut kasus Dativ. Artikel feminin 'die' berubah menjadi 'der' dalam Dativ.",
      },
      {
        question: "Pilih bentuk jamak Dativ yang benar (die Freunde): 'Am Samstag treffe ich mich mit ___.'",
        options: ["den Freunden", "die Freunde", "dem Freund"],
        correctIndex: 0,
        explanation:
          "Preposisi 'mit' selalu diikuti Dativ; jamak Dativ menggunakan artikel 'den' dan tambahan akhiran -n pada kata benda ('Freunden').",
      },
    ],
  },
  {
    levelCode: "CEFR_A2",
    slug: "de-a2-wechselpraepositionen",
    order: 21,
    pattern: "Wo? (posisi/diam) + Dativ | Wohin? (arah/gerak) + Akkusativ",
    title: "Preposisi Dua Kasus (Wechselpräpositionen: Wo vs. Wohin)",
    summary:
      "Sembilan preposisi lokasi (an, auf, hinter, in, neben, über, unter, vor, zwischen) dapat memakai Dativ atau Akkusativ bergantung pada maknanya. Gunakan Dativ saat menyatakan posisi diam/lokasi tetap (pertanyaan 'Wo?': liegen, stehen, sitzen, hängen), dan gunakan Akkusativ saat menyatakan perpindahan arah menuju suatu tempat (pertanyaan 'Wohin?': legen, stellen, setzen, hängen).",
    examplesJson: [
      {
        native: "Ich lege das Handy auf den Tisch. Jetzt liegt es auf dem Tisch.",
        reading: "ikh le-ge das hen-di auf den tisy. yetst likt es auf dem tisy",
        translation: "Saya meletakkan ponsel ke atas meja. Sekarang ponsel itu terletak di atas meja.",
      },
      {
        native: "Wir gehen heute Abend ins Kino, denn im Kino läuft ein guter Film.",
        reading: "wir ge-en hoi-te a-bent ins ki-no, den im ki-no loift ain gu-ter film",
        translation: "Malam ini kami pergi ke bioskop, karena di bioskop sedang tayang film bagus.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi (das Regal = netral, arah meletakkan): 'Sie stellt die Bücher in ___ Regal.'",
        options: ["dem", "das", "den"],
        correctIndex: 1,
        explanation:
          "'stellen' menyatakan arah perpindahan (Wohin?), sehingga memerlukan Akkusativ; 'das Regal' tetap 'das'.",
      },
      {
        question: "Lengkapi (die Wand = feminin, posisi diam): 'Das Bild hängt an ___ Wand.'",
        options: ["der", "die", "dem"],
        correctIndex: 0,
        explanation:
          "Kalimat menyatakan posisi diam (Wo?), sehingga 'an' diikuti Dativ; feminin 'die Wand' menjadi 'der Wand'.",
      },
    ],
  },
  {
    levelCode: "CEFR_A2",
    slug: "de-a2-praeteritum-sein-haben-modal",
    order: 22,
    pattern: "ich/er war | hatte | konnte | musste | wollte | durfte | sollte",
    title: "Bentuk Lampau Präteritum (sein, haben & Modalverben)",
    summary:
      "Meskipun percakapan sehari-hari di Jerman umumnya memakai Perfekt untuk kata kerja biasa, untuk 'sein', 'haben', dan semua kata kerja modal (können, müssen, wollen, dürfen, sollen) penutur asli hampir selalu menggunakan Präteritum karena jauh lebih ringkas. Perhatikan bahwa Umlaut pada Modalverb hilang dalam Präteritum (können → konnte, müssen → musste, dürfen → durfte).",
    examplesJson: [
      {
        native: "Gestern war ich sehr müde, weil ich viel Arbeit hatte.",
        reading: "ges-tern war ikh zer my-de, wail ikh fil ar-bait ha-te",
        translation: "Kemarin saya sangat lelah karena saya punya banyak pekerjaan.",
      },
      {
        native: "Als Kind wollte ich Pilot werden, aber ich musste lange warten.",
        reading: "als kint wol-te ikh pi-lot wer-den, a-ber ikh mus-te lang-e war-ten",
        translation: "Saat kecil saya ingin menjadi pilot, tetapi saya harus menunggu lama.",
      },
      {
        native: "Konntest du am Wochenende deine Familie anrufen?",
        reading: "kon-test du am wo-khen-en-de dai-ne fa-mi-li-e an-ru-fen?",
        translation: "Apakah kamu bisa menelepon keluargamu di akhir pekan?",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih bentuk Präteritum yang tepat dari 'müssen' untuk subjek 'wir':",
        options: ["wir müßten", "wir mussten", "wir gemusst"],
        correctIndex: 1,
        explanation:
          "Dalam Präteritum, Umlaut pada 'müssen' hilang sehingga menjadi 'wir mussten'. ('müssten' adalah Konjunktiv II).",
      },
      {
        question: "Lengkapi kalimat lampau berikut: 'Letzte Woche ___ wir drei Tage in München.'",
        options: ["waren", "sind", "hatten"],
        correctIndex: 0,
        explanation:
          "Menyatakan keberadaan di suatu tempat pada masa lampau memakai Präteritum dari 'sein' untuk 'wir', yaitu 'waren'.",
      },
    ],
  },
  {
    levelCode: "CEFR_A2",
    slug: "de-a2-reflexive-verben",
    order: 23,
    pattern: "ich mich/mir | du dich/dir | er/sie/es sich | wir uns | ihr euch | sie/Sie sich",
    title: "Kata Kerja Refleksif (Reflexive Verben)",
    summary:
      "Kata kerja refleksif menggunakan kata ganti refleksif yang merujuk kembali pada subjeknya sendiri, seperti sich freuen, sich erinnern, sich bewerben, atau sich ausruhen. Secara bawaan kata ganti refleksif berbentuk Akkusativ (mich, dich, sich), namun berubah menjadi Dativ (mir, dir) apabila sudah ada objek Akkusativ lain dalam kalimat (misalnya bagian tubuh: Ich putze mir die Zähne).",
    examplesJson: [
      {
        native: "Ich freue mich sehr auf meine neue Ausbildung in Hamburg.",
        reading: "ikh froi-e mikh zer auf mai-ne noi-e aus-bil-dung in ham-burk",
        translation: "Saya sangat menantikan program Ausbildung baru saya di Hamburg.",
      },
      {
        native: "Vor dem Essen wasche ich mir gründlich die Hände.",
        reading: "for dem e-sen wa-sye ikh mir grynt-likh di hen-de",
        translation: "Sebelum makan saya mencuci tangan saya dengan bersih.",
      },
      {
        native: "Interessierst du dich für deutsche Geschichte?",
        reading: "in-te-re-sirst du dikh fyr doitsy-e ge-syikh-te?",
        translation: "Apakah kamu tertarik pada sejarah Jerman?",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi kalimat berikut: 'Er bewirbt ___ um eine Stelle als Krankenpfleger.'",
        options: ["ihn", "sich", "ihm"],
        correctIndex: 1,
        explanation:
          "Untuk subjek orang ketiga (er/sie/es/sie/Sie), kata ganti refleksif selalu berbentuk 'sich'.",
      },
      {
        question: "Pilih kata ganti refleksif yang tepat (sudah ada objek 'eine Jacke'): 'Ich kaufe ___ eine warme Jacke.'",
        options: ["mich", "sich", "mir"],
        correctIndex: 2,
        explanation:
          "Karena sudah ada objek Akkusativ ('eine warme Jacke'), kata ganti refleksif untuk subjek 'ich' berubah menjadi Dativ ('mir').",
      },
    ],
  },
  {
    levelCode: "CEFR_A2",
    slug: "de-a2-komparativ-superlativ",
    order: 24,
    pattern: "so + Adj. + wie | Adj. + -er + als | am + Adj. + -(e)sten",
    title: "Perbandingan Kata Sifat (Komparativ & Superlativ)",
    summary:
      "Untuk menyatakan kesetaraan digunakan 'so ... wie' (sama ... seperti), sedangkan perbandingan lebih (Komparativ) menambahkan -er diikuti 'als' (lebih ... daripada). Tingkat paling (Superlativ) predikatif memakai pola 'am ... -(e)sten'. Banyak kata sifat satu suku kata mendapat Umlaut (alt → älter, groß → größer), dan ada bentuk tak beraturan wajib hafal: gut/besser/am besten, gern/lieber/am liebsten, viel/mehr/am meisten.",
    examplesJson: [
      {
        native: "Der ICE ist deutlich schneller als der Regionalzug.",
        reading: "der i-tse-e ist doit-likh syne-ler als der re-gi-o-nal-tsuk",
        translation: "Kereta cepat ICE jauh lebih cepat daripada kereta regional.",
      },
      {
        native: "Im Winter ist es in Deutschland genauso kalt wie in Österreich.",
        reading: "im win-ter ist es in doitsy-lant ge-nau-zo kalt wi in oes-te-raikh",
        translation: "Di musim dingin, Jerman sama dinginnya dengan Austria.",
      },
      {
        native: "Von allen Städten gefällt mir Freiburg am besten.",
        reading: "fon a-len syte-ten ge-felt mir frai-burk am bes-ten",
        translation: "Dari semua kota, Freiburg yang paling saya sukai.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi perbandingan berikut: 'Mein Bruder ist zwei Jahre ___ als ich.'",
        options: ["alter", "älter", "am ältesten"],
        correctIndex: 1,
        explanation:
          "Komparativ dari 'alt' mendapat Umlaut menjadi 'älter', dan berpasangan dengan 'als'.",
      },
      {
        question: "Pilih kata hubung yang benar untuk kesetaraan: 'Dieser Kaffee ist so stark ___ Espresso.'",
        options: ["als", "dann", "wie"],
        correctIndex: 2,
        explanation:
          "Pola kesetaraan selalu menggunakan 'so + Adjektiv + wie', sedangkan 'als' khusus untuk Komparativ.",
      },
    ],
  },

  // =========================================================================
  // CEFR_B1 (tambahan 5 -> total 7 bersama 2 grammar lama)
  // =========================================================================
  {
    levelCode: "CEFR_B1",
    slug: "de-b1-genitiv-besitz",
    order: 30,
    pattern: "des (+ Nomen -s/-es) | der (Feminin & Plural) | wegen/trotz/während + Genitiv",
    title: "Kasus Genitiv (Kepemilikan & Preposisi wegen, trotz, während)",
    summary:
      "Kasus Genitiv menyatakan hubungan kepemilikan atau keterkaitan antar kata benda (menjawab 'Wessen?') serta wajib digunakan setelah preposisi resmi seperti wegen (karena), trotz (meskipun), während (selama), dan (an)statt (alih-alih). Pada gender maskulin dan netral tunggal, artikel berubah menjadi 'des/eines' dan kata bendanya mendapat akhiran -s atau -es (des Hauses, des Vertrags), sedangkan feminin dan jamak memakai 'der'.",
    examplesJson: [
      {
        native: "Wegen des starken Regens fällt das Open-Air-Konzert heute aus.",
        reading: "we-gen des sytar-ken re-gens felt das o-pen-er-kon-tsert hoi-te aus",
        translation: "Karena hujan deras, konser ruang terbuka hari ini dibatalkan.",
      },
      {
        native: "Die Öffnungszeiten der Bibliothek wurden gestern geändert.",
        reading: "di oef-nungs-tsai-ten der bi-bli-o-tek wur-den ges-tern ge-en-dert",
        translation: "Jam buka perpustakaan tersebut telah diubah kemarin.",
      },
      {
        native: "Trotz eines kleinen Fehlers hat sie die Prüfung sehr gut bestanden.",
        reading: "trots ai-nes klai-nen fe-lers hat zi di pry-fung zer gut be-sytan-den",
        translation: "Meskipun ada kesalahan kecil, ia lulus ujian dengan sangat baik.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi kalimat Genitiv (der Stau = maskulin): 'Wegen ___ kamen wir zu spät.'",
        options: ["dem Stau", "des Staus", "den Stau"],
        correctIndex: 1,
        explanation:
          "Preposisi 'wegen' menuntut Genitiv baku; 'der Stau' menjadi 'des Staus' (artikel 'des' + akhiran -s).",
      },
      {
        question: "Lengkapi (die Pause = feminin): 'Während ___ sprechen die Teilnehmenden über den Kurs.'",
        options: ["der Pause", "des Pauses", "die Pause"],
        correctIndex: 0,
        explanation:
          "Artikel feminin dalam kasus Genitiv berubah dari 'die' menjadi 'der' tanpa tambahan -s pada kata benda.",
      },
    ],
  },
  {
    levelCode: "CEFR_B1",
    slug: "de-b1-relativsaetze",
    order: 31,
    pattern: "Nomen, der/die/das/den/dem/denen + ... + [Verb di Akhir]",
    title: "Kalimat Relatif (Relativsätze im Nominativ, Akkusativ & Dativ)",
    summary:
      "Kalimat relatif memberi keterangan tambahan pada sebuah kata benda (Bezugswort) dan selalu diapit tanda koma dengan kata kerja di posisi paling akhir. Gender dan jumlah Relativpronomen mengikuti kata benda yang dijelaskan, sedangkan kasusnya (Nominativ, Akkusativ, atau Dativ) ditentukan oleh fungsi gramatikalnya di dalam anak kalimat relatif tersebut. Khusus jamak Dativ, bentuknya adalah 'denen' (bukan 'den').",
    examplesJson: [
      {
        native: "Das ist der Kollege, der mir bei der Bewerbung geholfen hat.",
        reading: "das ist der ko-le-ge, der mir bai der be-wer-bung ge-hol-fen hat",
        translation: "Itulah rekan kerja yang telah membantu saya saat melamar kerja.",
      },
      {
        native: "Die Wohnung, die wir gestern besichtigt haben, liegt sehr zentral.",
        reading: "di wo-nung, di wir ges-tern be-zikh-tikht ha-ben, likt zer tsen-tral",
        translation: "Apartemen yang kami kunjungi kemarin terletak sangat strategis di pusat kota.",
      },
      {
        native: "Die Freunde, denen ich das Buch geliehen habe, wohnen in Leipzig.",
        reading: "di froin-de, de-nen ikh das bukh ge-li-en ha-be, wo-nen in laip-tsikh",
        translation: "Teman-teman yang saya pinjami buku itu tinggal di Leipzig.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi Relativpronomen (der Film = maskulin, objek Akkusativ dari 'sehen'): 'Der Film, ___ wir gesehen haben, war spannend.'",
        options: ["der", "den", "dem"],
        correctIndex: 1,
        explanation:
          "'der Film' bergender maskulin tunggal, dan di dalam anak kalimat ia menjadi objek Akkusativ dari 'sehen', sehingga memakai 'den'.",
      },
      {
        question: "Lengkapi (die Nachbarn = jamak, objek Dativ dari 'danken'): 'Das sind die Nachbarn, ___ wir herzlich danken.'",
        options: ["den", "die", "denen"],
        correctIndex: 2,
        explanation:
          "'danken' membutuhkan Dativ; Relativpronomen untuk jamak Dativ adalah 'denen'.",
      },
    ],
  },
  {
    levelCode: "CEFR_B1",
    slug: "de-b1-praeteritum-erzaehlung",
    order: 32,
    pattern: "Regulär: Stamm + -te | Irregulär: perubahan vokal akar (ging, schrieb, kam)",
    title: "Präteritum untuk Narasi, Berita & Laporan Tertulis",
    summary:
      "Berbeda dari Perfekt yang dominan di percakapan lisan, Präteritum adalah bentuk lampau standar untuk teks berita, cerita, biografi, dan laporan tertulis. Kata kerja beraturan menambahkan -te pada akar kata (machte, arbeitete), sedangkan kata kerja kuat mengubah vokal akarnya (gehen → ging, schreiben → schrieb, sprechen → sprach) tanpa akhiran pada subjek ich dan er/sie/es.",
    examplesJson: [
      {
        native: "Im Jahr 2022 zog sie nach Frankfurt und begann dort ihr Studium.",
        reading: "im yar tswai-tau-zent-tswai-unt-tswan-tsikh tsok zi nakh frank-furt unt be-gan dort ir sytud-i-um",
        translation: "Pada tahun 2022 ia pindah ke Frankfurt dan memulai studinya di sana.",
      },
      {
        native: "Der Sprecher erklärte die neuen Regeln und beantwortete alle Fragen.",
        reading: "der sypre-kher er-kler-te di noi-en re-geln unt be-ant-wor-te-te a-le fra-gen",
        translation: "Juru bicara itu menjelaskan aturan-aturan baru dan menjawab semua pertanyaan.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih bentuk Präteritum yang benar dari kata kerja kuat 'schreiben' untuk subjek 'er':",
        options: ["er schreibte", "er schrieb", "er geschrieb"],
        correctIndex: 1,
        explanation:
          "'schreiben' adalah kata kerja kuat (irregulär) dengan bentuk Präteritum 'schrieb' tanpa akhiran -t pada er/sie/es.",
      },
      {
        question: "Kapan bentuk Präteritum paling tepat digunakan dalam bahasa Jerman standar?",
        options: [
          "Saat menulis berita, cerita naratif, dan laporan resmi",
          "Hanya untuk kalimat tanya langsung di pasar",
          "Hanya untuk rencana masa depan",
        ],
        correctIndex: 0,
        explanation:
          "Präteritum adalah bentuk lampau utama untuk ragam tulis seperti berita, artikel, biografi, dan karya sastra.",
      },
    ],
  },
  {
    levelCode: "CEFR_B1",
    slug: "de-b1-passiv-vorgangspassiv",
    order: 33,
    pattern: "Subjek + werden (Präsens/Präteritum) + ... + Partizip II",
    title: "Kalimat Pasif Proses (Vorgangspassiv Präsens & Präteritum)",
    summary:
      "Vorgangspassiv menyoroti proses atau tindakan yang dilakukan, bukan pelakunya, dengan pola kata kerja bantu 'werden' + Partizip II di akhir kalimat (Präsens: wird gebaut; Präteritum: wurde gebaut). Jika pelaku ingin disebutkan, gunakan preposisi 'von' (+ Dativ) untuk orang/lembaga dan 'durch' (+ Akkusativ) untuk sebab, alat, atau perantara. Objek Akkusativ kalimat aktif berubah menjadi subjek Nominativ di kalimat pasif.",
    examplesJson: [
      {
        native: "Der Antrag wird innerhalb von zwei Wochen vom Amt bearbeitet.",
        reading: "der an-trak wirt in-ner-halp fon tswai wo-khen fom amt be-ar-bai-tet",
        translation: "Permohonan tersebut diproses oleh kantor pemerintah dalam waktu dua minggu.",
      },
      {
        native: "Das historische Rathaus wurde im neunzehnten Jahrhundert erbaut.",
        reading: "das his-to-ri-sye rat-haus wur-de im noin-tsen-ten yar-hun-dert er-baut",
        translation: "Balai kota bersejarah itu dibangun pada abad kesembilan belas.",
      },
      {
        native: "Die Straße wurde durch ein starkes Unwetter blockiert.",
        reading: "di sytra-se wur-de durkh ain sytar-kes un-we-ter blo-kirt",
        translation: "Jalan tersebut terhalang oleh badai yang hebat.",
      },
    ],
    quickChecksJson: [
      {
        question: "Ubah ke bentuk Vorgangspassiv Präteritum: 'Der Arzt untersuchte den Patienten.'",
        options: [
          "Der Patient wird vom Arzt untersucht.",
          "Der Patient wurde vom Arzt untersucht.",
          "Der Patient war vom Arzt untersucht.",
        ],
        correctIndex: 1,
        explanation:
          "Vorgangspassiv Präteritum memakai 'wurde' + Partizip II ('untersucht'), dan objek 'den Patienten' menjadi subjek 'Der Patient'.",
      },
      {
        question: "Preposisi mana yang tepat untuk pelaku berupa orang dalam kalimat pasif? 'Der Brief wurde ___ meiner Chefin unterschrieben.'",
        options: ["durch", "mit", "von"],
        correctIndex: 2,
        explanation:
          "Pelaku berupa orang atau institusi dalam kalimat pasif Jerman menggunakan 'von + Dativ'.",
      },
    ],
  },
  {
    levelCode: "CEFR_B1",
    slug: "de-b1-infinitiv-um-zu-damit",
    order: 34,
    pattern: "um + ... + zu + Infinitiv (subjek sama) | damit + Subjek + ... + Verb (subjek beda)",
    title: "Kalimat Tujuan (Finalsätze: um ... zu vs. damit)",
    summary:
      "Untuk menyatakan tujuan ('agar / supaya / untuk'), bahasa Jerman memiliki dua struktur utama. Gunakan konstruksi Infinitiv 'um ... zu + Infinitiv' bila subjek induk kalimat dan anak kalimat sama; pada kata kerja terpisah, 'zu' diselipkan di antara awalan dan akar kata (einzukaufen). Jika subjek induk kalimat dan anak kalimat berbeda, wajib menggunakan konjungsi Nebensatz 'damit' dengan kata kerja terkonjugasi di akhir.",
    examplesJson: [
      {
        native: "Ich besuche einen Intensivkurs, um schnell das B2-Zertifikat zu erreichen.",
        reading: "ikh be-zu-khe ai-nen in-ten-zif-kurs, um synel das be-tswai-tser-ti-fi-kat tsu er-rai-khen",
        translation: "Saya mengikuti kursus intensif untuk segera meraih sertifikat B2.",
      },
      {
        native: "Sie spricht langsam und deutlich, damit alle Gäste sie verstehen können.",
        reading: "zi syprikht lang-zam unt doit-likh, da-mit a-le ges-te zi fer-syte-en koe-nen",
        translation: "Ia berbicara pelan dan jelas agar semua tamu dapat memahaminya.",
      },
      {
        native: "Er steht früh auf, um pünktlich bei der Arbeit anzukommen.",
        reading: "er sytet fry auf, um pynkt-likh bai der ar-bait an-tsu-ko-men",
        translation: "Ia bangun pagi agar tiba tepat waktu di tempat kerja.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi kalimat dengan subjek berbeda: 'Ich schicke dir die Adresse, ___ du das Büro leicht findest.'",
        options: ["um ... zu", "damit", "weil"],
        correctIndex: 1,
        explanation:
          "Karena subjek pertama ('ich') berbeda dengan subjek kedua ('du'), kalimat tujuan wajib memakai 'damit'.",
      },
      {
        question: "Pilih bentuk 'um ... zu' yang benar untuk kata kerja terpisah 'einkaufen':",
        options: [
          "Ich gehe in die Stadt, um ein zu kaufen.",
          "Ich gehe in die Stadt, um zu einkaufen.",
          "Ich gehe in die Stadt, um einzukaufen.",
        ],
        correctIndex: 2,
        explanation:
          "Pada kata kerja terpisah (trennbares Verb), 'zu' disisipkan di tengah menjadi satu kata: 'einzukaufen'.",
      },
    ],
  },

  // =========================================================================
  // CEFR_B2 (5 baru -> total 5)
  // =========================================================================
  {
    levelCode: "CEFR_B2",
    slug: "de-b2-konjunktiv-2-irrealis",
    order: 40,
    pattern: "Wenn + K.II, (dann) + würde/K.II | Vergangenheit: hätte/wäre + Partizip II",
    title: "Pengandaian Tidak Nyata (Konjunktiv II Gegenwart & Vergangenheit)",
    summary:
      "Pada level B2, Konjunktiv II dipakai untuk menyatakan syarat atau pengandaian tidak nyata (Irrealis) pada masa kini maupun penyesalan di masa lampau. Pengandaian lampau dibentuk dengan 'hätte' atau 'wäre' + Partizip II di akhir kalimat. Dalam ragam tulis formal maupun gaya bahasa alami, konjungsi 'wenn' dapat dihilangkan dengan memindahkan kata kerja Konjunktiv II ke posisi pertama (Hätte ich Zeit, ...).",
    examplesJson: [
      {
        native: "Wenn ich mehr Zeit hätte, würde ich noch eine Fremdsprache lernen.",
        reading: "wen ikh mer tsait he-te, wyr-de ikh nokh ai-ne fremt-sypra-khe ler-nen",
        translation: "Seandainya saya punya lebih banyak waktu, saya akan belajar satu bahasa asing lagi.",
      },
      {
        native: "Hättest du mir früher Bescheid gesagt, wäre ich rechtzeitig gekommen.",
        reading: "he-test du mir fry-er be-syait ge-zakt, we-re ikh rekht-tsai-tikh ge-ko-men",
        translation: "Andai kamu memberi tahu saya lebih awal, saya pasti sudah datang tepat waktu.",
      },
      {
        native: "Ohne deine Unterstützung hätte ich die Prüfung nicht bestanden.",
        reading: "o-ne dai-ne un-ter-sytyt-sung he-te ikh di pry-fung nikht be-sytan-den",
        translation: "Tanpa dukunganmu, saya tidak akan lulus ujian itu.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih bentuk Konjunktiv II Vergangenheit yang tepat: 'Wenn der Zug pünktlich abgefahren ___, ___ wir den Anschluss nicht verpasst.'",
        options: ["hätte ... wären", "wäre ... hätten", "war ... haben"],
        correctIndex: 1,
        explanation:
          "'abfahren' memakai kata kerja bantu 'sein' → 'wäre abgefahren', sedangkan 'verpassen' memakai 'haben' → 'hätten verpasst'.",
      },
      {
        question: "Manakah kalimat pengandaian tanpa 'wenn' yang benar secara tata bahasa?",
        options: [
          "Ich hätte das gewusst, wäre ich zu Hause geblieben.",
          "Hätte ich das gewusst, wäre ich zu Hause geblieben.",
          "Gewusst hätte ich das, ich wäre zu Hause geblieben.",
        ],
        correctIndex: 1,
        explanation:
          "Saat 'wenn' dihilangkan, anak kalimat syarat langsung dimulai oleh kata kerja terkonjugasi ('Hätte ich ...'), lalu induk kalimat dimulai kata kerja ('wäre ich ...').",
      },
    ],
  },
  {
    levelCode: "CEFR_B2",
    slug: "de-b2-zustandspassiv-passiversatz",
    order: 41,
    pattern: "sein + Partizip II | sich lassen + Infinitiv | sein + zu + Infinitiv | Adj. -bar/-lich",
    title: "Pasif Keadaan (Zustandspassiv) & Alternatif Pasif (Passiversatzformen)",
    summary:
      "Berbeda dari Vorgangspassiv (werden + Partizip II) yang menyoroti proses, Zustandspassiv (sein + Partizip II) menyatakan kondisi hasil setelah suatu tindakan selesai (Die Tür ist geschlossen). Di level B2, kita juga sering memakai Passiversatzformen yang bernuansa modal tanpa kata 'werden', yaitu 'sich lassen + Infinitiv' (= können), 'sein + zu + Infinitiv' (= müssen/können), dan kata sifat berakhiran '-bar' (lösbar = kann gelöst werden).",
    examplesJson: [
      {
        native: "Die Geschäfte sind sonntags in Deutschland meistens geschlossen.",
        reading: "di ge-syef-te zint zon-taks in doitsy-lant mais-tens ge-sylo-sen",
        translation: "Toko-toko di Jerman pada hari Minggu sebagian besar dalam keadaan tutup.",
      },
      {
        native: "Dieses Problem lässt sich durch ein kurzes Gespräch leicht lösen.",
        reading: "di-zes pro-blem lest zikh durkh ain kur-tses ge-syprekh laikht loe-zen",
        translation: "Masalah ini dapat diselesaikan dengan mudah melalui percakapan singkat.",
      },
      {
        native: "Die neuen Sicherheitsregeln sind von allen Mitarbeitenden genau zu beachten.",
        reading: "di noi-en zi-kher-haits-re-geln zint fon a-len mit-ar-bai-ten-den ge-nau tsu be-akh-ten",
        translation: "Aturan keselamatan baru tersebut harus dipatuhi secara saksama oleh seluruh karyawan.",
      },
    ],
    quickChecksJson: [
      {
        question: "Bentuk Passiversatzform manakah yang setara dengan 'Die Aufgabe kann leicht gelöst werden'?",
        options: [
          "Die Aufgabe ist leicht gelöst.",
          "Die Aufgabe lässt sich leicht lösen.",
          "Die Aufgabe wird sich leicht lösen.",
        ],
        correctIndex: 1,
        explanation:
          "Konstruksi 'sich lassen + Infinitiv' selalu mengandung makna pasif + kemungkinan ('kann ... werden').",
      },
      {
        question: "Apa perbedaan utama antara 'Das Fenster wird geöffnet' dan 'Das Fenster ist geöffnet'?",
        options: [
          "'wird geöffnet' menyatakan proses pembukaan; 'ist geöffnet' menyatakan keadaan sudah terbuka",
          "'wird geöffnet' adalah masa lampau; 'ist geöffnet' adalah masa depan",
          "Keduanya bermakna persis sama dan bebas dipertukarkan",
        ],
        correctIndex: 0,
        explanation:
          "'werden + Partizip II' (Vorgangspassiv) menekankan aksi yang berlangsung, sedangkan 'sein + Partizip II' (Zustandspassiv) menekankan hasil/keadaan.",
      },
    ],
  },
  {
    levelCode: "CEFR_B2",
    slug: "de-b2-zweigliedrige-konnektoren",
    order: 42,
    pattern: "sowohl ... als auch | weder ... noch | nicht nur ... sondern auch | zwar ... aber | je ... desto",
    title: "Konjungsi Berpasangan (Zweiteilige Konnektoren)",
    summary:
      "Konjungsi berpasangan menghubungkan dua gagasan secara terstruktur dan sangat penting untuk esai, diskusi, dan presentasi Goethe B2. Pola seperti 'sowohl ... als auch' (baik ... maupun), 'weder ... noch' (tidak ... maupun tidak), dan 'zwar ... aber' (memang ... tetapi) memperjelas argumen. Khusus pola perbandingan proporsional 'je ... desto/umso', klausa 'je' adalah Nebensatz (kata kerja di akhir), sedangkan klausa 'desto' langsung diikuti Komparativ + kata kerja terkonjugasi.",
    examplesJson: [
      {
        native: "Sie spricht sowohl fließend Deutsch als auch sehr gut Englisch.",
        reading: "zi syprikht zo-wol fli-sent doitsy als aukh zer gut eng-lisy",
        translation: "Ia berbicara lancar baik bahasa Jerman maupun bahasa Inggris dengan sangat baik.",
      },
      {
        native: "Zwar ist die Miete in München hoch, aber die Lebensqualität ist ausgezeichnet.",
        reading: "tswar ist di mi-te in myn-khen hokh, a-ber di le-bens-kwa-li-tet ist aus-ge-tsaikh-net",
        translation: "Memang biaya sewa di München tinggi, tetapi kualitas hidupnya sangat baik.",
      },
      {
        native: "Je intensiver man übt, desto sicherer spricht man im Vorstellungsgespräch.",
        reading: "ye in-ten-zi-wer man ypt, des-to zi-khe-rer syprikht man im for-syte-lungs-ge-syprekh",
        translation: "Semakin intensif seseorang berlatih, semakin percaya diri ia berbicara dalam wawancara kerja.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih pasangan konjungsi untuk 'tidak ... dan juga tidak ...': 'Er trinkt ___ Kaffee ___ schwarzen Tee.'",
        options: ["sowohl ... als auch", "weder ... noch", "entweder ... oder"],
        correctIndex: 1,
        explanation:
          "'weder ... noch' menyatakan penyangkalan ganda (tidak A dan juga tidak B) tanpa perlu menambahkan 'nicht' lagi.",
      },
      {
        question: "Lengkapi urutan kata pada klausa 'je ... desto': 'Je früher wir buchen, ___.'",
        options: [
          "desto die Tickets sind günstiger",
          "desto günstiger sind die Tickets",
          "desto günstiger die Tickets sind",
        ],
        correctIndex: 1,
        explanation:
          "Setelah 'desto + Komparativ' ('desto günstiger'), kata kerja terkonjugasi ('sind') langsung menempati posisi berikutnya.",
      },
    ],
  },
  {
    levelCode: "CEFR_B2",
    slug: "de-b2-relativsaetze-genitiv-praeposition",
    order: 43,
    pattern: "..., Präposition + dem/der/den | ..., dessen/deren + Nomen | ..., was ...",
    title: "Kalimat Relatif Lanjutan (Preposisi, Genitiv dessen/deren & was)",
    summary:
      "Pada tingkat B2, kalimat relatif diperluas dengan tiga pola penting: preposisi yang diletakkan tepat di depan Relativpronomen (mit dem, über die), Relativpronomen Genitiv untuk kepemilikan ('dessen' untuk maskulin/netral tunggal, 'deren' untuk feminin/jamak), serta 'was' bila merujuk pada kata tak tentu (alles, nichts, etwas, das Beste) atau seluruh kalimat utama sebelumnya.",
    examplesJson: [
      {
        native: "Das ist die Kollegin, mit der ich das neue Projekt leite.",
        reading: "das ist di ko-le-gin, mit der ikh das noi-e pro-yekt lai-te",
        translation: "Itulah rekan kerja (wanita) yang bersamanya saya memimpin proyek baru ini.",
      },
      {
        native: "Der Bewerber, dessen Zeugnisse besonders überzeugten, bekam sofort eine Zusage.",
        reading: "der be-wer-ber, de-sen tsoik-ni-se be-zon-ders y-ber-tsoik-ten, be-kam zo-fort ai-ne tsu-za-ge",
        translation: "Pelamar yang ijazah-ijazahnya sangat meyakinkan itu langsung mendapat surat penerimaan.",
      },
      {
        native: "Er hat den Vertrag rechtzeitig verlängert, was mich sehr erleichtert hat.",
        reading: "er hat den fer-trak rekht-tsai-tikh fer-leng-ert, was mikh zer er-laikh-tert hat",
        translation: "Ia telah memperpanjang kontrak tepat waktu, hal yang membuat saya sangat lega.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi Relativpronomen Genitiv (die Autorin = feminin): 'Die Autorin, ___ Roman preisgekrönt wurde, hält heute einen Vortrag.'",
        options: ["dessen", "deren", "der"],
        correctIndex: 1,
        explanation:
          "Kepemilikan merujuk pada 'die Autorin' (feminin tunggal), sehingga Relativpronomen Genitiv yang tepat adalah 'deren' (bukan 'dessen').",
      },
      {
        question: "Pilih Relativpronomen yang tepat setelah 'alles': 'Das ist alles, ___ ich zu diesem Thema sagen kann.'",
        options: ["das", "welches", "was"],
        correctIndex: 2,
        explanation:
          "Setelah kata ganti tak tentu seperti 'alles', 'nichts', atau 'etwas', kalimat relatif selalu memakai 'was'.",
      },
    ],
  },
  {
    levelCode: "CEFR_B2",
    slug: "de-b2-partizip-als-adjektiv",
    order: 44,
    pattern: "Partizip I (Infinitiv + -d: aktif/berlangsung) | Partizip II (pasif/selesai) + Deklination",
    title: "Partizip I dan Partizip II sebagai Kata Sifat",
    summary:
      "Kedua bentuk partisip bahasa Jerman dapat berfungsi sebagai kata sifat di depan kata benda dan menerima akhiran deklinasi adjektiva normal (-e, -en, -er, -es). Partizip I (Infinitiv + -d, mis. lachend, steigend) bermakna aktif dan berlangsung bersamaan, sedangkan Partizip II (mis. repariert, gebucht) umumnya bermakna pasif atau tindakan yang sudah selesai dilakukan.",
    examplesJson: [
      {
        native: "Der lachende Junge winkte seinen Eltern am Bahnsteig zu.",
        reading: "der la-khen-de yung-e wingk-te zai-nen el-tern am baan-sytaik tsu",
        translation: "Anak laki-laki yang sedang tertawa itu melambai kepada orang tuanya di peron.",
      },
      {
        native: "Das frisch reparierte Fahrrad fährt wieder völlig geräuschlos.",
        reading: "das frisy re-pa-rir-te far-rat fert wi-der foe-likh ge-roisy-los",
        translation: "Sepeda yang baru saja diperbaiki itu melaju kembali tanpa suara sama sekali.",
      },
      {
        native: "Aufgrund der steigenden Mietpreise suchen viele Studierende eine WG.",
        reading: "auf-grunt der sytai-gen-den mit-prai-ze zu-khen fi-le sytud-i-ren-de ai-ne we-ge",
        translation: "Karena harga sewa yang terus meningkat, banyak mahasiswa mencari apartemen berbagi (WG).",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih bentuk partisip yang tepat untuk makna aktif-berlangsung ('air yang sedang mendidih', das Wasser):",
        options: ["das gekochte Wasser", "das kochende Wasser", "das kochen Wasser"],
        correctIndex: 1,
        explanation:
          "Makna aktif dan sedang berlangsung memakai Partizip I ('kochend') + akhiran deklinasi '-e' setelah artikel 'das' → 'das kochende Wasser'.",
      },
      {
        question: "Pilih bentuk partisip untuk makna pasif-selesai ('kontrak yang sudah ditandatangani', der Vertrag):",
        options: ["der unterschreibende Vertrag", "der unterschriebene Vertrag", "der unterschreiben Vertrag"],
        correctIndex: 1,
        explanation:
          "Kontrak tersebut telah ditandatangani (pasif dan selesai), sehingga memakai Partizip II ('unterschrieben') + akhiran '-e'.",
      },
    ],
  },

  // =========================================================================
  // CEFR_C1 (5 baru -> total 5)
  // =========================================================================
  {
    levelCode: "CEFR_C1",
    slug: "de-c1-konjunktiv-1-indirekte-rede",
    order: 50,
    pattern: "Stamm + -e / -est / -e / -en / -et / -en (sein → sei) | Ersatz: Konjunktiv II",
    title: "Kalimat Tidak Langsung & Bahasa Berita (Konjunktiv I)",
    summary:
      "Konjunktiv I adalah penanda kalimat tidak langsung (Indirekte Rede) dalam jurnalistik, teks akademik, dan laporan resmi untuk mengutip pernyataan pihak lain secara netral tanpa menyatakan setuju atau tidak setuju. Bentuk paling sering muncul adalah orang ke-3 tunggal (er sei, habe, könne, arbeite). Apabila bentuk Konjunktiv I sama persis dengan Indikativ (sering terjadi pada subjek ich/wir/sie jamak), bahasa Jerman menggantinya dengan Konjunktiv II (mis. 'sie hätten' alih-alih 'sie haben').",
    examplesJson: [
      {
        native: "Die Ministerin erklärte, das neue Gesetz sei ein wichtiger Schritt für den Klimaschutz.",
        reading: "di mi-nis-te-rin er-kler-te, das noi-e ge-zets zai ain wikh-ti-ger syrit fyr den kli-ma-syuts",
        translation: "Menteri itu menyatakan bahwa undang-undang baru tersebut merupakan langkah penting bagi perlindungan iklim.",
      },
      {
        native: "Der Zeuge sagte aus, er habe den Unfall nicht selbst gesehen, sondern nur gehört.",
        reading: "der tsoi-ge zak-te aus, er ha-be den un-fal nikht zelpst ge-ze-en, zon-dern nur ge-hoert",
        translation: "Saksi tersebut bersaksi bahwa ia tidak melihat sendiri kecelakaan itu, melainkan hanya mendengarnya.",
      },
      {
        native: "Die Forschenden betonten, sie hätten noch weitere Daten auszuwerten.",
        reading: "di for-syen-den be-ton-ten, zi he-ten nokh wai-te-re da-ten aus-tsu-wer-ten",
        translation: "Para peneliti menekankan bahwa mereka masih memiliki data lanjutan untuk dievaluasi.",
      },
    ],
    quickChecksJson: [
      {
        question: "Ubah kutipan langsung berikut ke Konjunktiv I: Der Sprecher sagt: 'Das Projekt ist abgeschlossen.'",
        options: [
          "Der Sprecher sagt, das Projekt war abgeschlossen.",
          "Der Sprecher sagt, das Projekt sei abgeschlossen.",
          "Der Sprecher sagt, das Projekt ist abgeschlossen gewesen.",
        ],
        correctIndex: 1,
        explanation:
          "Bentuk Konjunktiv I dari 'sein' untuk orang ke-3 tunggal adalah 'sei' (tanpa -e tambahan).",
      },
      {
        question: "Mengapa kalimat berita memakai 'sie hätten' dalam 'Die Experten erklärten, sie hätten keine Zweifel'?",
        options: [
          "Karena Konjunktiv I 'sie haben' identik dengan Indikativ sehingga diganti Konjunktiv II",
          "Karena para ahli meragukan pernyataan mereka sendiri",
          "Karena 'haben' tidak memiliki bentuk Konjunktiv I sama sekali",
        ],
        correctIndex: 0,
        explanation:
          "Aturan penggantian (Ersatzregel): jika Konjunktiv I sama dengan Indikativ (seperti 3. Plural 'haben'), gunakan Konjunktiv II ('hätten') agar status kutipan tetap jelas.",
      },
    ],
  },
  {
    levelCode: "CEFR_C1",
    slug: "de-c1-erweiterte-partizipialattribute",
    order: 51,
    pattern: "Artikel + [Keterangan/Pelaku/Objek] + (zu +) Partizip I/II (+ Endung) + Nomen",
    title: "Atribut Partisip Diperluas (Erweiterte Partizipialattribute)",
    summary:
      "Ciri khas utama teks ilmiah, hukum, dan berita tingkat C1 adalah memadatkan seluruh anak kalimat relatif menjadi atribut panjang di sebelah kiri kata benda (Linksattribut). Semua keterangan waktu, tempat, atau pelaku diletakkan di antara artikel dan partisip, sedangkan partisipnya berada tepat sebelum kata benda. Untuk makna pasif dengan keharusan/kemungkinan, digunakan konstruksi Gerundiv 'zu + Partizip I' (das zu lösende Problem = das Problem, das gelöst werden muss/kann).",
    examplesJson: [
      {
        native: "Die letzte Woche im Bundestag verabschiedete Reform tritt im Januar in Kraft.",
        reading: "di lets-te wo-khe im bun-des-tak fer-ap-syi-de-te re-form trit im ya-nu-ar in kraft",
        translation: "Reformasi yang disahkan pekan lalu di parlemen Bundestag mulai berlaku pada bulan Januari.",
      },
      {
        native: "Der seit Jahren an dieser Klinik forschende Arzt erhielt einen wichtigen Preis.",
        reading: "der zait ya-ren an di-zer kli-nik for-syen-de artst er-hilt ai-nen wikh-ti-gen prais",
        translation: "Dokter yang telah bertahun-tahun meneliti di klinik ini meraih sebuah penghargaan penting.",
      },
      {
        native: "Die bis Freitag einzureichenden Unterlagen müssen vollständig beglaubigt sein.",
        reading: "di bis frai-tak ain-tsu-rai-khen-den un-ter-la-gen my-sen fol-syten-dikh be-glau-bikht zain",
        translation: "Dokumen-dokumen yang harus diserahkan paling lambat hari Jumat wajib dilegalisasi secara lengkap.",
      },
    ],
    quickChecksJson: [
      {
        question: "Padatkan kalimat relatif ini menjadi atribut partisip: 'Die Studie, die von den Universitäten veröffentlicht wurde, ...'",
        options: [
          "Die von den Universitäten veröffentlichende Studie ...",
          "Die von den Universitäten veröffentlichte Studie ...",
          "Die veröffentlichte von den Universitäten Studie ...",
        ],
        correctIndex: 1,
        explanation:
          "Makna pasif-selesai memakai Partizip II ('veröffentlichte') yang diletakkan tepat di depan kata benda 'Studie', dengan frasa pelaku di antara artikel dan partisip.",
      },
      {
        question: "Apa makna konstruksi Gerundiv 'eine kaum zu unterschätzende Herausforderung'?",
        options: [
          "Sebuah tantangan yang hampir tidak boleh diremehkan",
          "Sebuah tantangan yang sudah selesai diremehkan",
          "Sebuah tantangan yang sedang meremehkan pihak lain",
        ],
        correctIndex: 0,
        explanation:
          "Pola 'zu + Partizip I' (Gerundiv) selalu membawa makna pasif modal ('die kaum unterschätzt werden darf/kann').",
      },
    ],
  },
  {
    levelCode: "CEFR_C1",
    slug: "de-c1-nominalisierung-verbalisierung",
    order: 52,
    pattern: "Nebensatz (weil/obwohl/während/damit) ⇄ Präposition + Nomen + Genitiv",
    title: "Nominalisasi & Gaya Bahasa Akademik (Nominalstil vs. Verbalstil)",
    summary:
      "Kemampuan mengubah kalimat verbal (Nebensatz dengan kata kerja) menjadi frasa nominal padat (Nominalstil) dan sebaliknya (Verbalisierung) adalah inti ujian Goethe C1 dan TestDaF. Konjungsi subordinatif dipasangkan dengan preposisi formal yang umumnya menuntut Genitiv: weil → aufgrund/wegen, obwohl → trotz, während → während, wenn → bei, damit → zur/zwecks. Kata kerja diubah menjadi kata benda (sering berakhiran -ung atau Infinitiv berkapital) sehingga informasi menjadi ringkas namun padat.",
    examplesJson: [
      {
        native: "Aufgrund der stark steigenden Energiekosten senkte der Betrieb seinen Verbrauch.",
        reading: "auf-grunt der sytark sytai-gen-den e-ner-gi-kos-ten zengk-te der be-trip zai-nen fer-braukh",
        translation: "Berdasarkan biaya energi yang meningkat tajam, perusahaan tersebut menekan konsumsinya.",
      },
      {
        native: "Bei rechtzeitiger Einreichung des Antrags erhalten Sie eine schriftliche Bestätigung.",
        reading: "bai rekht-tsai-ti-ger ain-rai-khung des an-traks er-hal-ten zi ai-ne syrift-li-khe be-syte-ti-gung",
        translation: "Apabila permohonan diserahkan tepat waktu, Anda akan menerima konfirmasi tertulis.",
      },
      {
        native: "Zur Verbesserung der Luftqualität wurden neue Fahrradwege angelegt.",
        reading: "tsur fer-be-se-rung der luft-kwa-li-tet wur-den noi-e far-rat-we-ge an-ge-lekt",
        translation: "Demi peningkatan kualitas udara, jalur-jalur sepeda baru telah dibangun.",
      },
    ],
    quickChecksJson: [
      {
        question: "Ubah kalimat verbal ini ke Nominalstil yang tepat: 'Obwohl es stark regnete, fand das Konzert statt.'",
        options: [
          "Wegen des starken Regens fand das Konzert statt.",
          "Trotz des starken Regens fand das Konzert statt.",
          "Bei starkem Regen fand das Konzert statt.",
        ],
        correctIndex: 1,
        explanation:
          "Konjungsi konsesif 'obwohl' (meskipun) dalam gaya nominal dipadankan dengan preposisi 'trotz + Genitiv'.",
      },
      {
        question: "Preposisi nominalisasi mana yang tepat untuk menggantikan konjungsi tujuan 'damit / um ... zu'?",
        options: ["zur / zwecks", "infolge", "mangels"],
        correctIndex: 0,
        explanation:
          "Makna final/tujuan dalam gaya nominal dinyatakan dengan 'zu / zur (+ Dativ)' atau 'zwecks (+ Genitiv)'.",
      },
    ],
  },
  {
    levelCode: "CEFR_C1",
    slug: "de-c1-subjektive-modalverben",
    order: 53,
    pattern: "muss / dürfte / könnte / mag / soll / will + Infinitiv (Präsens / Perfekt)",
    title: "Makna Subjektif Kata Kerja Modal (Vermutung & Fremdaussage)",
    summary:
      "Selain makna objektif dasar, kata kerja modal di tingkat C1 sering mengungkapkan derajat keyakinan penutur (epistemik/Vermutung) atau sumber informasi dari pihak lain (Fremdaussage). Untuk dugaan, skalanya bertingkat dari hampir pasti ('muss' ~95%), sangat mungkin ('dürfte' ~75%), hingga mungkin saja ('könnte/mag' ~50%). Sementara itu, 'soll' berarti 'katanya/menurut laporan', dan 'will' berarti 'subjek mengklaim sendiri' (sering dengan nada ragu); untuk peristiwa lampau, keduanya diikuti Infinitiv Perfekt (Partizip II + haben/sein).",
    examplesJson: [
      {
        native: "Das Licht im Büro brennt noch; die Abteilungsleiterin muss noch da sein.",
        reading: "das likht im by-ro brent nokh; di ap-tai-lungs-lai-te-rin mus nokh da zain",
        translation: "Lampu di kantor masih menyala; kepala departemen pasti masih ada di sana.",
      },
      {
        native: "Dem Zeitungsbericht zufolge soll das Unternehmen hundert neue Stellen schaffen.",
        reading: "dem tsai-tungs-be-rikht tsu-fol-ge zol das un-ter-ne-men hun-dert noi-e syte-len sya-fen",
        translation: "Menurut laporan surat kabar, perusahaan itu kabarnya akan membuka seratus lowongan baru.",
      },
      {
        native: "Er will zur Tatzeit im Ausland gewesen sein, doch es gibt keinen Beweis dafür.",
        reading: "er wil tsur tat-tsait im aus-lant ge-we-zen zain, dokh es gipt kai-nen be-wais da-fyr",
        translation: "Ia mengklaim berada di luar negeri saat kejadian, tetapi tidak ada bukti untuk itu.",
      },
    ],
    quickChecksJson: [
      {
        question: "Apa makna kalimat 'Der Politiker soll in den Skandal verwickelt gewesen sein'?",
        options: [
          "Politikus itu seharusnya terlibat dalam skandal tersebut",
          "Menurut kabar/laporan orang lain, politikus itu terlibat dalam skandal tersebut",
          "Politikus itu mengaku sendiri bahwa ia terlibat dalam skandal tersebut",
        ],
        correctIndex: 1,
        explanation:
          "'soll + Infinitiv Perfekt' menyatakan informasi dari pihak ketiga (katanya / menurut berita), berbeda dari 'will' yang berarti klaim diri sendiri.",
      },
      {
        question: "Kata kerja modal mana yang menyatakan dugaan dengan tingkat keyakinan tinggi sekitar 70–80% ('kemungkinan besar')?",
        options: ["dürfte", "darf", "wollte"],
        correctIndex: 0,
        explanation:
          "Bentuk Konjunktiv II 'dürfte' dalam penggunaan subjektif menyatakan dugaan kuat ('kemungkinan besar / wahrscheinlich').",
      },
    ],
  },
  {
    levelCode: "CEFR_C1",
    slug: "de-c1-funktionsverbgefuege",
    order: 54,
    pattern: "(Präposition) + abstraktes Nomen + Funktionsverb (stellen, treffen, kommen, bringen)",
    title: "Gabungan Kata Kerja-Nomina Resmi (Funktionsverbgefüge)",
    summary:
      "Funktionsverbgefüge (FVG) adalah kolokasi tetap antara kata benda abstrak dan kata kerja fungsional yang makna leksikal aslinya memudar, seperti 'eine Entscheidung treffen' (= entscheiden) atau 'in Kraft treten' (= gültig werden). Dalam bahasa administrasi, bisnis, dan akademik, FVG dipilih karena memungkinkan nuansa aspek (awal, proses, hasil) dan variasi aktif/pasif secara alami (mis. 'zur Verfügung stellen' aktif vs. 'zur Verfügung stehen' pasif/keadaan). Kata bendanya biasanya tanpa artikel atau dengan artikel tetap yang tidak boleh diubah sembarangan.",
    examplesJson: [
      {
        native: "Die Hochschule stellt den Studierenden zahlreiche digitale Ressourcen zur Verfügung.",
        reading: "di hokh-syu-le sytelt den sytud-i-ren-den tsal-rai-khe di-gi-ta-le re-sur-sen tsur fer-fy-gung",
        translation: "Perguruan tinggi tersebut menyediakan banyak sumber daya digital bagi para mahasiswa.",
      },
      {
        native: "Nach langer Beratung wurde schließlich eine einstimmige Entscheidung getroffen.",
        reading: "nakh lang-er be-ra-tung wur-de sylis-likh ai-ne ain-syti-mi-ge ent-syai-dung ge-tro-fen",
        translation: "Setelah perundingan panjang, akhirnya diambil sebuah keputusan bulat.",
      },
      {
        native: "Die neue Verordnung tritt am ersten Oktober bundesweit in Kraft.",
        reading: "di noi-e fer-ord-nung trit am ers-ten ok-to-ber bun-des-wait in kraft",
        translation: "Peraturan baru tersebut mulai berlaku secara nasional pada tanggal satu Oktober.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih kata kerja fungsional yang tepat untuk kolokasi 'mempertimbangkan' ('in Betracht ___'):",
        options: ["machen", "ziehen", "nehmen"],
        correctIndex: 1,
        explanation:
          "Kolokasi baku dalam bahasa Jerman adalah 'etwas in Betracht ziehen' (mempertimbangkan sesuatu).",
      },
      {
        question: "Pasangan FVG manakah yang bermakna pasif/keadaan ('sedang didiskusikan') dari 'etwas zur Diskussion stellen'?",
        options: [
          "zur Diskussion stehen",
          "zur Diskussion bringen",
          "zur Diskussion treffen",
        ],
        correctIndex: 0,
        explanation:
          "'zur Diskussion stellen' bermakna aktif (mengajukan untuk dibahas), sedangkan padanan keadaan/pasifnya adalah 'zur Diskussion stehen'.",
      },
    ],
  },

  // =========================================================================
  // CEFR_C2 (5 baru -> total 5)
  // =========================================================================
  {
    levelCode: "CEFR_C2",
    slug: "de-c2-modalpartikeln-nuancen",
    order: 60,
    pattern: "Mittelfeld (tanpa tekanan): doch, ja, eben, halt, wohl, schon, denn, eigentlich",
    title: "Partikel Modal & Nuansa Pragmatik Penutur Asli (Modalpartikeln)",
    summary:
      "Modalpartikeln (Abtönungspartikeln) adalah kata-kata kecil tak bertekanan di Mittelfeld yang mengubah sikap emosional, prasangka, atau kedekatan pragmatik sebuah tuturan tanpa mengubah arti harfiah kalimat. Misalnya, 'ja' menandai rasa takjub atau pengetahuan bersama, 'doch' mengingatkan sesuatu yang seharusnya sudah diketahui atau membantah halus, 'eben/halt' mengekspresikan kepasrahan terhadap kenyataan tak terubah, dan 'denn/eigentlich' membuat pertanyaan terdengar ramah dan ingin tahu. Pada tingkat C2, penutur mampu mengombinasikannya secara alami (mis. 'doch mal', 'ja wohl') dan memahami bahwa Modalpartikeln tidak pernah menempati posisi Vorfeld.",
    examplesJson: [
      {
        native: "Das weißt du doch! Warum fragst du denn noch einmal nach?",
        reading: "das waist du dokh! wa-rum frakst du den nokh ain-mal nakh?",
        translation: "Kamu kan sudah tahu itu! Memangnya kenapa kamu bertanya sekali lagi?",
      },
      {
        native: "Du sprichst ja hervorragend Deutsch — wie lange lebst du eigentlich schon hier?",
        reading: "du syprikhst ya her-for-ra-gent doitsy — wi lang-e lepst du ai-gent-likh syon hir?",
        translation: "Wah, bahasa Jermanmu bagus sekali — ngomong-ngomong, sudah berapa lama kamu tinggal di sini?",
      },
      {
        native: "Es regnet schon wieder; da kann man halt nichts machen.",
        reading: "es rek-net syon wi-der; da kan man halt nikhts ma-khen",
        translation: "Hujan turun lagi; ya mau bagaimana lagi, kita tidak bisa berbuat apa-apa.",
      },
    ],
    quickChecksJson: [
      {
        question: "Partikel modal mana yang tepat untuk ungkapan pasrah menerima fakta yang tidak bisa diubah ('So ist das ___')?",
        options: ["denn", "eben / halt", "bloß"],
        correctIndex: 1,
        explanation:
          "'eben' dan 'halt' (lebih kolokial) menyatakan bahwa suatu kenyataan tidak bisa diubah lagi ('ya memang begitulah adanya').",
      },
      {
        question: "Manakah pernyataan yang benar mengenai posisi Modalpartikeln dalam kalimat bahasa Jerman?",
        options: [
          "Dapat diletakkan di Vorfeld (posisi 1) untuk penekanan",
          "Selalu berada di Mittelfeld tanpa tekanan suara dan tidak bisa berdiri sendiri sebagai jawaban",
          "Wajib diletakkan setelah kata kerja di akhir kalimat (Nachfeld)",
        ],
        correctIndex: 1,
        explanation:
          "Modalpartikeln sejati tidak bertekanan (unbetont), tidak dapat menempati posisi Vorfeld, dan selalu berada di Mittelfeld.",
      },
    ],
  },
  {
    levelCode: "CEFR_C2",
    slug: "de-c2-informationsstruktur-topologisches-modell",
    order: 61,
    pattern: "Vorfeld | Linke Klammer | Mittelfeld (Thema → Rhema) | Rechte Klammer | Nachfeld",
    title: "Struktur Informasi, Topologi Kalimat & Ausklammerung (Nachfeld)",
    summary:
      "Pada tingkat C2, keluwesan urutan kata Jerman dipahami melalui model topologis (Vorfeld, Linke Klammer, Mittelfeld, Rechte Klammer, Nachfeld) serta alur Thema (informasi lama) menuju Rhema (informasi baru yang paling penting di akhir Mittelfeld). Memindahkan objek atau frasa preposisi ke Vorfeld (Topikalisierung) menciptakan kohesi wacana dan kontras tajam. Selain itu, Ausklammerung menempatkan perbandingan (als/wie) atau frasa preposisi yang sangat panjang ke Nachfeld (setelah kata kerja akhir) agar kalimat panjang tetap nyaman dibaca dan didengar.",
    examplesJson: [
      {
        native: "Mit einem derartigen Ergebnis hatte zu Beginn der Verhandlungen kaum jemand gerechnet.",
        reading: "mit ai-nem der-ar-ti-gen er-gep-nis ha-te tsu be-gin der fer-hand-lung-en kaum ye-mant ge-rekh-net",
        translation: "Dengan hasil semacam itu, hampir tidak seorang pun memperkirakannya pada awal perundingan.",
      },
      {
        native: "Sie hat im Seminar viel überzeugender argumentiert als ihr erfahrener Vorredner.",
        reading: "zi hat im ze-mi-nar fil y-ber-tsoi-gen-der ar-gu-men-tirt als ir er-fa-re-ner for-red-ner",
        translation: "Ia berargumen jauh lebih meyakinkan di seminar dibandingkan pembicara sebelumnya yang berpengalaman.",
      },
      {
        native: "Der Ausschuss hat sich gestern intensiv auseinandergesetzt mit den langfristigen Folgen der Digitalisierung.",
        reading: "der aus-syus hat zikh ges-tern in-ten-zif aus-ai-nan-der-ge-zetst mit den lang-fris-ti-gen fol-gen der di-gi-ta-li-zi-rung",
        translation: "Komite tersebut kemarin membahas secara intensif konsekuensi jangka panjang dari digitalisasi.",
      },
    ],
    quickChecksJson: [
      {
        question: "Apa fungsi utama teknik 'Ausklammerung' (memindahkan frasa berat ke Nachfeld setelah Rechte Klammer)?",
        options: [
          "Mengubah kalimat berita menjadi kalimat tanya",
          "Meringankan beban kognitif pembaca/pendengar pada kalimat panjang atau menonjolkan elemen tertentu",
          "Mengganti kasus Genitiv menjadi Nominativ",
        ],
        correctIndex: 1,
        explanation:
          "Ausklammerung mencegah jarak kurung kalimat (Satzklammer) terlalu lebar pada frasa preposisi berat atau perbandingan, sekaligus bisa memberi penekanan gaya.",
      },
      {
        question: "Dalam prinsip Thema-Rhema bahasa Jerman, di bagian mana informasi baru yang paling penting biasanya ditempatkan?",
        options: [
          "Di awal Mittelfeld tepat setelah kata kerja posisi 2",
          "Menjelang akhir Mittelfeld (sebelum Rechte Klammer)",
          "Selalu di luar tanda koma di depan Vorfeld",
        ],
        correctIndex: 1,
        explanation:
          "Informasi lama (Thema) cenderung muncul lebih awal, sedangkan informasi baru yang difokuskan (Rhema) mengalir ke bagian akhir Mittelfeld.",
      },
    ],
  },
  {
    levelCode: "CEFR_C2",
    slug: "de-c2-komplexe-hypotaxen-satzgefuege",
    order: 62,
    pattern: "wenngleich / obschon | es sei denn, (dass) | insofern als | zumal | wohingegen",
    title: "Subordinasi Kompleks & Konjungsi Sastra-Akademik (Hypotaxen)",
    summary:
      "Wacana C2 (editorial surat kabar berkualitas, esai ilmiah, dan karya sastra) menuntut penguasaan konjungsi subordinatif ragam tinggi yang jauh lebih presisi daripada weil/aber biasa. Gunakan 'wenngleich/obschon' (konsesif halus), 'zumal' (menambahkan alasan penguat, 'terlebih lagi karena'), 'wohingegen' (kontras tajam), 'insofern als' (batasan cakupan, 'sejauh bahwa'), dan 'es sei denn' (pengecualian syarat, 'kecuali jika'). Perhatikan struktur khusus 'es sei denn': tanpa 'dass', ia diikuti urutan induk kalimat (V2), sedangkan dengan 'dass' kata kerja pindah ke akhir.",
    examplesJson: [
      {
        native: "Wenngleich die Maßnahme anfangs umstritten war, erwies sie sich rasch als wirksam.",
        reading: "wen-glaikh di mas-na-me an-fangs um-sytrit-ten war, er-wis zi zikh rasy als wirk-zam",
        translation: "Kendatipun langkah tersebut awalnya kontroversial, ia segera terbukti efektif.",
      },
      {
        native: "Die Vereinbarung gilt als angenommen, es sei denn, ein Mitglied erhebt fristgerecht Einspruch.",
        reading: "di fer-ain-ba-rung gilt als an-ge-no-men, es zai den, ain mit-glit er-hept frist-ge-rekht ain-syprukh",
        translation: "Kesepakatan itu dianggap disetujui, kecuali apabila seorang anggota mengajukan keberatan tepat waktu.",
      },
      {
        native: "Das Vorhaben scheiterte an fehlenden Mitteln, zumal die Energiekosten unerwartet stiegen.",
        reading: "das for-ha-ben syai-ter-te an fe-len-den mi-teln, tsu-mal di e-ner-gi-kos-ten un-er-war-tet syti-gen",
        translation: "Rencana itu gagal karena kurangnya dana, terlebih lagi karena biaya energi melonjak tak terduga.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih konjungsi yang paling tepat untuk menambahkan alasan penguat ('terlebih lagi karena'): 'Wir sollten die Reise verschieben, ___ ein schwerer Sturm vorhergesagt wird.'",
        options: ["wohingegen", "zumal", "obschon"],
        correctIndex: 1,
        explanation:
          "'zumal' berfungsi menambahkan alasan tambahan yang semakin memperkuat pernyataan utama ('apalagi karena / terlebih lagi karena').",
      },
      {
        question: "Manakah kelanjutan kalimat yang tepat setelah 'es sei denn' (tanpa kata 'dass')?",
        options: [
          "..., es sei denn, du rechtzeitig absagst.",
          "..., es sei denn, du sagst rechtzeitig ab.",
          "..., es sei denn, absagst du rechtzeitig.",
        ],
        correctIndex: 1,
        explanation:
          "Tanpa 'dass', klausa setelah 'es sei denn' mengikuti urutan induk kalimat (Hauptsatz, V2): 'du sagst rechtzeitig ab'.",
      },
    ],
  },
  {
    levelCode: "CEFR_C2",
    slug: "de-c2-weiterfuehrende-nebensaetze-aposition",
    order: 63,
    pattern: "Hauptsatz, was / wobei / weshalb / woraufhin ... | Nomen, [Apposition im gleichen Kasus], ...",
    title: "Anak Kalimat Lanjutan (Weiterführende Nebensätze) & Aposisi Kasus",
    summary:
      "Weiterführende Nebensätze tidak membatasi satu kata benda, melainkan mengembangkan gagasan seluruh kalimat utama sebelumnya memakai kata hubung seperti 'was', 'wobei' (dengan catatan bahwa), 'weshalb' (sehingga), atau 'woraufhin' (yang kemudian memicu). Di samping itu, aposisi (keterangan penjelas yang diapit koma di samping kata benda) wajib selaras kasusnya dengan kata benda acuan (Kongruenz), termasuk dalam Dativ dan Genitiv—kesalahan kongruensi aposisi adalah jebakan umum bahkan bagi pembelajar tingkat lanjut.",
    examplesJson: [
      {
        native: "Die Kommission veröffentlichte ihren Abschlussbericht, woraufhin eine lebhafte Debatte entbrannte.",
        reading: "di ko-mi-si-on fer-oe-fent-likh-te i-ren ap-sylus-be-rikht, wo-rauf-hin ai-ne lep-haf-te de-ba-te ent-bran-te",
        translation: "Komisi tersebut menerbitkan laporan akhirnya, yang segera memicu perdebatan sengit.",
      },
      {
        native: "Wir danken Frau Dr. Weber, der langjährigen Leiterin des Instituts, für ihren Einsatz.",
        reading: "wir dang-ken frau dok-tor we-ber, der lang-ye-ri-gen lai-te-rin des in-sti-tuts, fyr i-ren ain-zats",
        translation: "Kami berterima kasih kepada Ibu Dr. Weber, direktur lama institut ini, atas dedikasinya.",
      },
      {
        native: "Die Methode liefert präzise Messwerte, wobei allerdings der hohe Zeitaufwand zu berücksichtigen ist.",
        reading: "di me-to-de li-fert pre-tsi-ze mes-wer-te, wo-bai a-ler-dings der ho-e tsait-auf-want tsu be-ryk-zikh-ti-gen ist",
        translation: "Metode tersebut menghasilkan nilai ukur yang presisi, meskipun demikian kebutuhan waktu yang tinggi tetap harus diperhitungkan.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi kasus aposisi yang sesuai dengan 'meinem Kollegen' (Dativ): 'Ich gratuliere meinem Kollegen, ___ dieses Fachbuchs, zum Erfolg.'",
        options: ["der Autor", "den Autor", "dem Autor"],
        correctIndex: 2,
        explanation:
          "'gratulieren' menuntut Dativ ('meinem Kollegen'), sehingga aposisinya juga wajib berbentuk Dativ: 'dem Autor'.",
      },
      {
        question: "Kata hubung weiterführender Nebensatz mana yang paling tepat untuk menyatakan reaksi langsung berikutnya ('yang segera disusul oleh')?",
        options: ["woraufhin", "obgleich", "insofern"],
        correctIndex: 0,
        explanation:
          "'woraufhin' menghubungkan peristiwa di induk kalimat dengan akibat atau reaksi yang langsung menyusul sesudahnya.",
      },
    ],
  },
  {
    levelCode: "CEFR_C2",
    slug: "de-c2-konjunktiv-irrealer-vergleich-stil",
    order: 64,
    pattern: "als ob / als wenn + ... + K.I/II | als + K.I/II (tanpa ob) | sei es ..., sei es ...",
    title: "Perbandingan Irealis & Ragam Retoris Konjunktiv (als ob / als + Verb)",
    summary:
      "Kalimat perbandingan tidak nyata ('seolah-olah') dibentuk dengan 'als ob' atau 'als wenn' (kata kerja Konjunktiv di akhir), atau secara lebih elegan dan ringkas hanya dengan 'als' yang langsung diikuti kata kerja Konjunktiv (Er tat, als wüsste er nichts). Meski Konjunktiv II dominan untuk nuansa tidak nyata, Konjunktiv I sering muncul dalam ragam sastra dan jurnalistik bila bentuknya jelas berbeda dari Indikativ. Selain itu, C2 mencakup formula retoris Konjunktiv I yang mengkristal seperti 'sei es ..., sei es ...' (entah karena ... atau ...) dan 'wie dem auch sei' (bagaimanapun juga).",
    examplesJson: [
      {
        native: "Er antwortete so gelassen, als hätte er die schwierige Frage längst vorausgesehen.",
        reading: "er ant-wor-te-te zo ge-la-sen, als he-te er di sywi-ri-ge fra-ge lengst fo-raus-ge-ze-en",
        translation: "Ia menjawab dengan begitu tenang, seolah-olah ia telah lama menduga pertanyaan sulit itu.",
      },
      {
        native: "Sie verhielt sich, als ob sie von der gesamten Angelegenheit nichts wisse.",
        reading: "zi fer-hilt zikh, als op zi fon der ge-zam-ten an-ge-le-gen-hait nikhts wi-se",
        translation: "Ia bersikap seolah-olah ia tidak mengetahui apa pun mengenai seluruh persoalan tersebut.",
      },
      {
        native: "Wie dem auch sei: Sei es aus Überzeugung, sei es aus Vorsicht, wir müssen jetzt handeln.",
        reading: "wi dem aukh zai: zai es aus y-ber-tsoi-gung, zai es aus for-zikht, wir my-sen yetst han-deln",
        translation: "Bagaimanapun juga: entah karena keyakinan ataupun karena kehati-hatian, kita harus bertindak sekarang.",
      },
    ],
    quickChecksJson: [
      {
        question: "Ubah 'Er schaut mich an, als ob er mich nicht kennen würde' menjadi versi ringkas tanpa 'ob':",
        options: [
          "Er schaut mich an, als er mich nicht kenne.",
          "Er schaut mich an, als kenne er mich nicht.",
          "Er schaut mich an, als nicht kenne er mich.",
        ],
        correctIndex: 1,
        explanation:
          "Ketika 'ob' dihilangkan dari 'als ob', kata kerja Konjunktiv langsung mengikuti 'als' (inversi): 'als kenne/kennte/würde er ...'.",
      },
      {
        question: "Apa arti ungkapan retoris Konjunktiv I 'Wie dem auch sei' dalam wacana formal?",
        options: [
          "Bagaimanapun keadaannya / terlepas dari hal itu",
          "Seandainya saja hal itu tidak pernah terjadi",
          "Sebagaimana telah dibuktikan sebelumnya",
        ],
        correctIndex: 0,
        explanation:
          "'Wie dem auch sei' adalah frasa konsesif-retoris tetap yang berarti 'bagaimanapun juga / terlepas dari itu semua'.",
      },
    ],
  },
];
