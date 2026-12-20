"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { signup } from "@/app/actions/auth";
import Field from "./Field";

export default function SignupForm() {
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
    defaultValues: { role: "CUSTOMER" },
  });

  const role = useWatch({ control, name: "role" }); // 선택된 역할을 실시간으로 알 수 있어요 (칩 색을 바꾸는 데 사용)

  async function onSubmit(values: Values) {
    setServerError("");
    const result = await signup(values);
    if (!result.ok) {
      setServerError(t(`errors.${result.code}` as never) ?? t("errors.UNKNOWN"));
      return;
    }
    router.push("/me");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <span className="mb-1.5 block text-sm font-semibold">{t("roleLabel")}</span>
        <div className="grid grid-cols-2 gap-2">
          {(["CUSTOMER", "PARTNER"] as const).map((r) => (
            <label
              key={r}
              className={`cursor-pointer rounded-card border px-3 py-3 text-center font-semibold ${
                role === r
                  ? "border-cta bg-accent-soft text-cta"
                  : "border-line text-muted"
              }`}
            >
              <input type="radio" value={r} className="sr-only" {...register("role")} />
              {t(r === "CUSTOMER" ? "roleCustomer" : "rolePartner")}
            </label>
          ))}
        </div>
      </div>

      <Field label={t("name")} autoComplete="name" error={errors.name?.message} {...register("name")} />
      <Field
        label={t("email")}
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />
      <Field
        label={t("password")}
        type="password"
        autoComplete="new-password"
        error={errors.password?.message}
        {...register("password")}
      />
      {serverError && <p className="text-sm text-red-600">{serverError}</p>}
      <button
        disabled={isSubmitting}
        className="w-full rounded-card bg-cta py-3.5 font-semibold text-white disabled:opacity-60"
      >
        {t("signupButton")}
      </button>
    </form>
  );
}
