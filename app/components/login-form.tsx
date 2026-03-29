"use client";

import { signIn, signOut } from "next-auth/react";
import useSWR from "swr";
import Image from "next/image";
import { useState } from "react";

export function LoginForm() {
  const { data: userData } = useSWR("/api/user");
  const user = userData?.user;

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (mode === "signup") {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, name }),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error ?? "Something went wrong");
        return;
      }
    }

    const res = await signIn("credentials", { email, password, redirect: false });
    if (res?.error) setError("Invalid email or password");
  }

  function switchMode(next: "signin" | "signup") {
    setMode(next);
    setError("");
    setName("");
    setEmail("");
    setPassword("");
  }

  if (user) {
    return (
      <div className="flex items-center gap-3">
        {user.image && <Image src={user.image} alt={user.name} width={36} height={36} className="rounded-full" />}
        <span className="text-sm text-neutral-300">{user.name}</span>
        <button
          onClick={() => signOut()}
          className="text-sm text-neutral-400 hover:text-white transition-colors hover:cursor-pointer"
        >
          Sign out
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-sm flex flex-col gap-6">
      <div className="flex border border-neutral-800 rounded-lg p-1 gap-1">
        <button
          onClick={() => switchMode("signin")}
          className={`flex-1 text-sm py-1.5 rounded-md transition-colors hover:cursor-pointer ${mode === "signin" ? "bg-neutral-800 text-white" : "text-neutral-500 hover:text-neutral-300"}`}
        >
          Sign in
        </button>
        <button
          onClick={() => switchMode("signup")}
          className={`flex-1 text-sm py-1.5 rounded-md transition-colors hover:cursor-pointer ${mode === "signup" ? "bg-neutral-800 text-white" : "text-neutral-500 hover:text-neutral-300"}`}
        >
          Sign up
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        {mode === "signup" && (
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="bg-neutral-900 border border-neutral-800 text-white text-sm rounded-lg px-4 py-2.5 placeholder-neutral-500 focus:outline-none focus:border-neutral-600"
          />
        )}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="bg-neutral-900 border border-neutral-800 text-white text-sm rounded-lg px-4 py-2.5 placeholder-neutral-500 focus:outline-none focus:border-neutral-600"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="bg-neutral-900 border border-neutral-800 text-white text-sm rounded-lg px-4 py-2.5 placeholder-neutral-500 focus:outline-none focus:border-neutral-600"
        />
        {error && <p className="text-red-400 text-xs">{error}</p>}
        <button
          type="submit"
          className="bg-white text-neutral-900 text-sm font-medium py-2.5 rounded-lg hover:bg-neutral-100 transition-colors hover:cursor-pointer"
        >
          {mode === "signin" ? "Sign in" : "Create account"}
        </button>
      </form>

      <div className="flex items-center gap-3">
        <div className="flex-1 h-px bg-neutral-800" />
        <span className="text-neutral-500 text-xs">or</span>
        <div className="flex-1 h-px bg-neutral-800" />
      </div>

      <button
        onClick={() => signIn("google")}
        className="flex items-center justify-center gap-3 bg-neutral-900 border border-neutral-800 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-neutral-800 transition-colors hover:cursor-pointer"
      >
        <GoogleIcon />
        Continue with Google
      </button>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18">
      <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" />
      <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" />
      <path fill="#FBBC05" d="M3.964 10.707A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.707V4.961H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.039l3.007-2.332z" />
      <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.961L3.964 7.293C4.672 5.163 6.656 3.58 9 3.58z" />
    </svg>
  );
}
