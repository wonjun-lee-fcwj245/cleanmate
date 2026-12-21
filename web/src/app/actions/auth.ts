"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { api, type LoginRequest, type SignupRequest } from "@/lib/api";

// 서버 액션: 폼에서 호출하면 "서버에서" 실행됩니다.
// 그래서 토큰을 브라우저 자바스크립트가 못 읽는 httpOnly 쿠키에 안전하게 저장할 수 있어요.

export type AuthResult = { ok: true } | { ok: false; code: string };

// 응답에서 꺼낸 토큰을 쿠키에 저장합니다.
async function saveToken(token: string) {
  (await cookies()).set("token", token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7일
    secure: process.env.NODE_ENV === "production",
  });
}

// 백엔드 호출 결과(data 또는 error)를 화면용 결과로 바꿉니다.
async function toResult(
  call: Promise<{ data?: { token: string }; error?: unknown }>,
): Promise<AuthResult> {
  try {
    const { data, error } = await call;
    if (!data) {
      const code = (error as { code?: string } | undefined)?.code;
      return { ok: false, code: code ?? "UNKNOWN" };
    }
    await saveToken(data.token);
    return { ok: true };
  } catch {
    return { ok: false, code: "NETWORK" }; // 백엔드에 연결 안 됨
  }
}

export async function login(values: LoginRequest) {
  return toResult(api.POST("/api/auth/login", { body: values }));
}

// 화면에서는 고객/클리너만 고를 수 있어서 role 타입을 좁혀 둡니다.
export async function signup(values: SignupRequest & { role: "CUSTOMER" | "PARTNER" }) {
  return toResult(api.POST("/api/auth/signup", { body: values }));
}

export async function logout() {
  (await cookies()).delete("token");
  redirect("/");
}
