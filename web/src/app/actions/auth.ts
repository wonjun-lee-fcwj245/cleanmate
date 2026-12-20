"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { API_URL } from "@/lib/api";

// 서버 액션: 폼에서 호출하면 "서버에서" 실행됩니다.
// 그래서 토큰을 브라우저 자바스크립트가 못 읽는 httpOnly 쿠키에 안전하게 저장할 수 있어요.

export type AuthResult = { ok: true } | { ok: false; code: string };

async function authRequest(path: string, body: unknown): Promise<AuthResult> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });
  } catch {
    return { ok: false, code: "NETWORK" }; // 백엔드에 연결 안 됨
  }

  const data = await res.json().catch(() => null);
  if (!res.ok) return { ok: false, code: data?.code ?? "UNKNOWN" };

  (await cookies()).set("token", data.token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7일
    secure: process.env.NODE_ENV === "production",
  });
  return { ok: true };
}

export async function login(values: { email: string; password: string }) {
  return authRequest("/api/auth/login", values);
}

export async function signup(values: {
  email: string;
  password: string;
  name: string;
  role: "CUSTOMER" | "PARTNER";
}) {
  return authRequest("/api/auth/signup", values);
}

export async function logout() {
  (await cookies()).delete("token");
  redirect("/");
}
