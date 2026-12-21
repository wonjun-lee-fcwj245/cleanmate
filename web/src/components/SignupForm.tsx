"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { signup } from "@/app/actions/auth";
import Button from "./Button";
import Field from "./Field";

export default function SignupForm({
  initialRole = "CUSTOMER",
}: {
  initialRole?: "CUSTOMER" | "PARTNER";
}) {
  const t = useTranslations("auth");
  const router = useRouter();
  const [serverError, setServerError] = useState("");

  const schema = z.object({
    role: z.enum(["CUSTOMER", "PARTNER"]),
    name: z.string().min(1, t("errors.required")).max(50),
    email: z.email(t("errors.email")),
    password: z.string().min(8, t("errors.passwordMin")).max(72),
  });
  type Values = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { role: initialRole },
  });

  const role = useWatch({ control, name: "role" }); // 선택된 역할을 실시간으로 알 수 있어요 (칩 색을 바꾸는 데 사용)

  async function onSubmit(values: Values) {
    setServerError("");
    const result = await signup(values);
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
      <div>
        <span className="mb-1.5 block text-sm font-semibold">
          {t("roleLabel")}
        </span>
        <div className="grid grid-cols-2 gap-2">
          {(["CUSTOMER", "PARTNER"] as const).map((r) => (
            <label
              key={r}
              // 선택된 쪽만 파란 테두리 + 옅은 파란 바탕 (DESIGN.md "역할 선택"), 높이 48px
              className={`flex h-12 cursor-pointer items-center justify-center rounded-card border text-[15px] transition-colors ${
                role === r
                  ? "border-cta bg-accent-soft font-semibold text-cta"
                  : "border-line bg-background text-muted"
              }`}
            >
              <input
                type="radio"
                value={r}
                className="sr-only"
                {...register("role")}
              />
              {t(r === "CUSTOMER" ? "roleCustomer" : "rolePartner")}
            </label>
          ))}
        </div>
        {/* 클리너를 고르면 승인 절차 안내를 보여 줍니다 (가입 전에 알고 들어오도록) */}
        {role === "PARTNER" && (
          <p className="mt-4 rounded-card bg-accent-soft px-3.5 py-3 text-sm">
            {t("partnerNotice")}
          </p>
        )}
      </div>

      <Field
        label={t("name")}
        placeholder={t("namePlaceholder")}
        autoComplete="name"
        error={errors.name?.message}
        {...register("name")}
      />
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
        autoComplete="new-password"
        placeholder={t("passwordPlaceholder")}
        error={errors.password?.message}
        {...register("password")}
      />
      {serverError && <p className="text-sm text-danger">{serverError}</p>}
      <Button disabled={isSubmitting} className="mt-2">
        {t("signupSubmit")}
      </Button>
    </form>
  );
}
