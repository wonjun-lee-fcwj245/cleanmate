"use client";

import { useTranslations } from "next-intl";
import { logout } from "@/app/actions/auth";

export default function LogoutButton() {
  const t = useTranslations("auth");
  return (
    <button
      onClick={() => logout()}
      className="w-full rounded-card border border-line py-3.5 font-semibold"
    >
      {t("logout")}
    </button>
  );
}
