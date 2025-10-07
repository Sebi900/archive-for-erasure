"use client";
import { useState } from "react";
import ErasingText from "@/components/ErasingText";

export default function HomePage() {
  const [text, setText] = useState("");
  const [id, setId] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const res = await fetch("/upload", { method: "POST", body: fd });
    const data = await res.json();
    setId(data.id);
  };

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-2xl mb-4">Archive for Erasure</h1>

      <form onSubmit={onSubmit} className="flex flex-col gap-3">
        <textarea
          name="text"
          placeholder="Write something to be forgotten…"
          className="border p-3 h-40"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="border px-4 py-2 w-fit">Archive</button>
      </form>

      {text && !id && (
        <>
          <h2 className="mt-6 text-sm uppercase tracking-wider">
            Live preview
          </h2>
          <ErasingText text={text} mode="letters" />
        </>
      )}

      {id && (
        <p className="mt-6 text-sm text-neutral-500">
          archived (ephemeral) with id: <code>{id}</code>
        </p>
      )}
    </main>
  );
}
