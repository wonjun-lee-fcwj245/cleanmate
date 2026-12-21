import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import { getTranslations } from "next-intl/server";
import LoginForm from "@/components/LoginForm";

// 폴더 이름이 곧 주소: app/login/page.tsx → /login
export default async function LoginPage() {
  const t = await getTranslations("auth");
  return (
    <>
      <PublicHeader />
      <main className="mx-auto w-full max-w-md px-5 py-8">
        <h1 className="mb-6 text-[22px] font-bold">{t("loginTitle")}</h1>
        <LoginForm />
        <p className="mt-4 text-center text-sm text-muted">
          {t("noAccount")}{" "}
          <Link href="/signup" className="font-semibold text-cta">
            {t("signupButton")}
          </Link>
        </p>
      </main>
    </>
  );
}
