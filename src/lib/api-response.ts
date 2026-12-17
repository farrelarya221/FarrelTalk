import { NextResponse } from "next/server";
import { ZodError } from "zod";

export interface ApiSuccess<T> {
  success: true;
  data: T;
}

export interface ApiFailure {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

export function ok<T>(data: T, status = 200) {
  return NextResponse.json<ApiSuccess<T>>({ success: true, data }, { status });
}

export function fail(
  code: string,
  message: string,
  status = 400,
  details?: unknown
) {
  return NextResponse.json<ApiFailure>(
    {
      success: false,
      error: { code, message, ...(details !== undefined ? { details } : {}) },
    },
    { status }
  );
}

export function handleApiError(err: unknown) {
  if (err instanceof ZodError) {
    return fail(
      "VALIDATION_ERROR",
      err.issues[0]?.message ?? "Data masukan tidak valid.",
      400,
      err.flatten()
    );
  }
  console.error("[API_ERROR]", err);
  return fail(
    "INTERNAL_ERROR",
    "Terjadi kesalahan pada server. Silakan coba beberapa saat lagi.",
    500
  );
}
