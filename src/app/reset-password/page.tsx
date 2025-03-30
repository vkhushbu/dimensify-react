"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useMessage } from "@/context/message-context";
import AuthSidebar from "@/components/auth-sidebar";
import { useState } from "react";

export default function ResetPasswordPage() {
  const router = useRouter();
  const { showMessage } = useMessage();
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    // Check if we have an email parameter
    const email = new URLSearchParams(window.location.search).get('email');
    if (!email) {
      showMessage("Invalid reset link", "error");
      setIsOpen(false);
    }
  }, [showMessage]);

  const handleClose = () => {
    setIsOpen(false);
    router.push('/');
  };

  const handleShowPage = (page: "login" | "register" | "change-password" | "forgot-password" | "edit-profile") => {
    // This will be handled by the ResetPassword component
  };

  return (
    <AuthSidebar
      open={isOpen}
      onClose={handleClose}
      setIsAuthenticated={() => {}}
    />
  );
} 