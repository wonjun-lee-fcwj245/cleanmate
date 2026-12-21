"use client";

import { useTranslations } from "next-intl";
import { logout } from "@/app/actions/auth";
import Button from "./Button";

// 로그아웃은 약한 행동이라 글자 버튼(ghost)에 회색으로 둡니다 (DESIGN.md "마이페이지 메뉴")
export default function LogoutButton() {
  const t = useTranslations("auth");
  return (
    <Button variant="quiet" onClick={() => logout()}>
      {t("logout")}
    </Button>
  );
}
