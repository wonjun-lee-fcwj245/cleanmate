import Link from "next/link";
import { getTranslations } from "next-intl/server";
import SignupForm from "@/components/SignupForm";

export default async function SignupPage() {
  const t = await getTranslations("auth");
  return (
    <main className="mx-auto w-full max-w-md px-5 py-12">
      <h1 className="mb-8 text-[22px] font-bold">{t("signupTitle")}</h1>
      <SignupForm />
      <p className="mt-6 text-center text-sm text-muted">
        {t("haveAccount")}{" "}
        <Link href="/login" className="font-semibold text-cta">
          {t("loginButton")}
        </Link>
      </p>
    </main>
  );
}
