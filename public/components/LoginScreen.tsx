import React, { useState } from "react";

import { Switch } from "./Switch";

/** Shown while there is no session: full-screen photo, SSO on a frosted panel on the right. */
export function LoginScreen() {
  const failed = new URLSearchParams(window.location.search).has("erro");
  const [remember, setRemember] = useState(false);

  return (
    <main className="
      relative grid min-h-dvh grid-cols-1 bg-gray-950 text-mist-200
      lg:grid-cols-[1fr_26rem]
    ">
      <img
        src="/images/login.png"
        alt=""
        className="absolute inset-0 size-full object-cover"
      />
      <div className="
        relative flex flex-col items-center gap-8 bg-gray-950/50 px-8 pt-[18vh]
        text-center backdrop-blur-xl
        lg:col-start-2
      ">
        <img
          src="/icons/android-chrome-512x512.png"
          alt=""
          className="size-28 rounded-3xl"
        />
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold text-white">Integra</h1>
          <p className="text-sm text-gray-300">Bem-vindo</p>
        </div>
        {failed && (
          <p role="alert" className="text-sm text-red-400">
            Não foi possível entrar. Tente novamente.
          </p>
        )}
        <Switch
          checked={remember}
          onChange={setRemember}
          label="Manter conectado"
        />
        <a
          href={remember ? "/auth/login?remember=1" : "/auth/login"}
          className="
            w-full max-w-xs rounded-lg bg-blue-900 px-4 py-3 font-medium
            text-white
            hover:bg-blue-800
          "
        >
          Entrar com Login Único
        </a>
      </div>
    </main>
  );
}
