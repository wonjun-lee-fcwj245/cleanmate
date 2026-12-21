import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import { getTranslations } from "next-intl/server";
import SignupForm from "@/components/SignupForm";

// 랜딩의 "클리너로 시작하기"는 /signup?role=PARTNER 로 와서 클리너가 미리 골라져 있게 합니다.
export default async function SignupPage({
  searchParams,
}: PageProps<"/signup">) {
  const { role } = await searchParams; // Next.js 16: searchParams는 기다려서(await) 꺼냅니다
  const t = await getTranslations("auth");
  return (
    <>
      <PublicHeader />
      <main className="mx-auto w-full max-w-md px-5 py-8">
        <h1 className="mb-6 text-[22px] font-bold">{t("signupTitle")}</h1>
        <SignupForm initialRole={role === "PARTNER" ? "PARTNER" : "CUSTOMER"} />
        <p className="mt-4 text-center text-sm text-muted">
          {t("haveAccount")}{" "}
          <Link href="/login" className="font-semibold text-cta">
            {t("loginButton")}
          </Link>
        </p>
      </main>
    </>
  );
}
