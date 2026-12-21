"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { login } from "@/app/actions/auth";
import Button from "./Button";
import Field from "./Field";

export default function LoginForm() {
  const t = useTranslations("auth");
  const router = useRouter();
  const [serverError, setServerError] = useState("");

  // zod: "입력값이 이런 모양이어야 한다"는 규칙. 어기면 아래 문구가 오류로 나옵니다.
  const schema = z.object({
    email: z.email(t("errors.email")),
    password: z.string().min(1, t("errors.required")),
  });
  type Values = z.infer<typeof schema>;

  // react-hook-form: 입력값 관리 + 검증 + 제출을 도와주는 도구
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema) });

  async function onSubmit(values: Values) {
    setServerError("");
    const result = await login(values);
    if (!result.ok) {
      setServerError(
        t(`errors.${result.code}` as never) ?? t("errors.UNKNOWN"),
      );
      return;
    }
    router.push("/me");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Field
        label={t("email")}
        type="email"
        autoComplete="email"
        placeholder={t("emailPlaceholder")}
        error={errors.email?.message}
        {...register("email")}
      />
      <Field
        label={t("password")}
        type="password"
        autoComplete="current-password"
        placeholder={t("passwordPlaceholder")}
        error={errors.password?.message}
        {...register("password")}
      />
      {serverError && <p className="text-sm text-danger">{serverError}</p>}
      <Button disabled={isSubmitting} className="mt-2">
        {t("loginButton")}
      </Button>
    </form>
  );
}
