"use client";

import { Trash2 } from "lucide-react";
import { turSil } from "../actions";

export function SilButonu({ id, baslik }: { id: string; baslik: string }) {
  return (
    <form
      action={turSil}
      onSubmit={(e) => {
        if (!confirm(`"${baslik}" silinsin mi? Bu işlem geri alınamaz.`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button type="submit" title="Sil" aria-label={`${baslik} turunu sil`} className="grid h-9 w-9 place-items-center rounded-lg text-[#a12a31] hover:bg-[#fdecec]">
        <Trash2 className="h-4.5 w-4.5" aria-hidden="true" />
      </button>
    </form>
  );
}
