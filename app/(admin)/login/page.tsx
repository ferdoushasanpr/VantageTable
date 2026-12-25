"use client";

import { loginHandler } from "@/actions/auth";
import { useActionState } from "react";
import { Mail, Lock, ShieldCheck } from "lucide-react";

export default function LoginPage() {
  const [state, formAction] = useActionState(loginHandler, {
    error: "",
  });

  return (
    <section className="w-full min-h-[100dvh] bg-dark-light flex items-center justify-center px-4 py-8 sm:px-6 md:py-12 lg:py-16">
      <div className="w-full max-w-sm sm:max-w-md mx-auto bg-[#12100A] rounded-2xl p-5 sm:p-8 md:p-10 shadow-xl">
        
        {/* Header */}
        <div className="my-2">
          <h5 className="font-bold text-xl sm:text-2xl text-center text-white">
            Welcome Back
          </h5>

          <p className="text-xs sm:text-sm text-center text-light/70 my-2 leading-relaxed">
            Sign in to manage your kitchen and staff.
          </p>
        </div>

        {/* Login Form */}
        <form className="my-6 sm:my-8" action={formAction}>
          
          {/* Error Message */}
          {state?.error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs sm:text-sm p-3 rounded-xl text-center mb-4 animate-shake break-words">
              {state.error}
            </div>
          )}

          {/* Email */}
          <div className="flex flex-col py-2">
            <label
              htmlFor="email"
              className="text-white text-sm font-medium"
            >
              Email Address
            </label>

            <div className="flex items-center gap-2 border border-[#36302a] my-2 px-3 py-3 rounded-xl sm:rounded-2xl focus-within:border-[#F4AF25] transition-colors">
              <Mail
                size={18}
                className="text-light/70 shrink-0"
              />

              <input
                id="email"
                type="email"
                name="email"
                autoComplete="email"
                required
                className="w-full min-w-0 bg-transparent text-sm sm:text-base text-white outline-none placeholder:text-light/70 placeholder:font-work"
                placeholder="admin@restaurant.com"
              />
            </div>
          </div>

          {/* Password */}
          <div className="flex flex-col py-2">
            <label
              htmlFor="password"
              className="text-white text-sm font-medium"
            >
              Password
            </label>

            <div className="flex items-center gap-2 border border-[#36302a] my-2 px-3 py-3 rounded-xl sm:rounded-2xl focus-within:border-[#F4AF25] transition-colors">
              <Lock
                size={18}
                className="text-light/70 shrink-0"
              />

              <input
                id="password"
                type="password"
                name="password"
                autoComplete="current-password"
                required
                className="w-full min-w-0 bg-transparent text-sm sm:text-base text-white outline-none placeholder:text-light/70"
                placeholder="••••••••"
              />
            </div>
          </div>

          {/* Remember Session */}
          <div className="flex items-center gap-2 my-3">
            <input
              id="remember"
              type="checkbox"
              name="remember"
              className="w-4 h-4 shrink-0 accent-[#F4AF25] cursor-pointer"
            />

            <label
              htmlFor="remember"
              className="text-white text-xs sm:text-sm cursor-pointer"
            >
              Remember this session
            </label>
          </div>

          {/* Submit Button */}
          <div className="text-center mt-5">
            <button
              type="submit"
              className="w-full bg-primary hover:bg-[#e6a22b] active:scale-[0.98] py-3 sm:py-4 rounded-xl sm:rounded-2xl text-sm sm:text-base text-white font-semibold transition-all duration-200 cursor-pointer"
            >
              Sign In
            </button>
          </div>
        </form>

        {/* Security Footer */}
        <div className="flex items-center gap-2 justify-center flex-wrap">
          <ShieldCheck
            size={16}
            className="text-light/70 shrink-0"
          />

          <p className="font-bold text-xs sm:text-sm text-light/70 my-2 text-center">
            Secure SSL Encryption
          </p>
        </div>
      </div>
    </section>
  );
}
