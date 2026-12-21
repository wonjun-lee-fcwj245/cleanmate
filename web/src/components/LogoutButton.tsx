"use client";

import { useTranslations } from "next-intl";
import { logout } from "@/app/actions/auth";
import Button from "./Button";

export default function LogoutButton() {
  const t = useTranslations("auth");
  return (
    <Button variant="secondary" onClick={() => logout()}>
      {t("logout")}
    </Button>
  );
}
