"use client";

import { signIn } from "next-auth/react";

const LoginForm = () => {
  return (
    <button
      type="button"
      onClick={() => signIn("google", { redirectTo: "/home" })}
      className="px-8 py-3 rounded-full bg-blue-400 text-white font-semibold shadow-lg hover:bg-blue-500 transition-all border border-blue-200"
    >
      Sign in with Google
    </button>
  );
};

export default LoginForm;