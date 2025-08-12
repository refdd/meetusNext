import AuthLogo from "@/components/auth/AuthLogo";
import LayoutFromLogin from "@/components/auth/LayoutFromLogin";
import React from "react";

function Login() {
  return (
    <div className="  h-[100dvh] flex justify-center bg-[#E9ECF2]  px-6 lg:px-8 overflow-hidden">
      <LayoutFromLogin />
      <AuthLogo />
    </div>
  );
}

export default Login;
