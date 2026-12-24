"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Input } from "@/components/ui/input";

interface ChipInputProps {
  id: string;
  values: string[];
  onChange: (values: string[]) => void;
  max: number;
  placeholder: string;
  lowercase?: boolean;
  invalid?: boolean;
}

// A text box that turns each entry into a small removable chip (cast names, tags).
// Enter or a comma adds the entry.
export default function ChipInput({ id, values, onChange, max, placeholder, lowercase, invalid }: ChipInputProps) {
  const [text, setText] = useState("");
  const full = values.length >= max;

  const add = (raw: string) => {
    const parts = raw
      .split(",")
      .map((part) => (lowercase ? part.trim().toLowerCase() : part.trim()))
      .filter(Boolean);
    if (parts.length === 0) return;
    const next = [...values];
    for (const part of parts) {
      if (next.length >= max) break;
      if (!next.some((v) => v.toLowerCase() === part.toLowerCase())) next.push(part);
    }
    onChange(next);
    setText("");
  };

  return (
    <div>
      <div className="flex gap-2">
        <Input
          id={id}
          value={text}
          disabled={full}
          aria-invalid={invalid}
          placeholder={full ? `Maximum of ${max} reached` : placeholder}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === ",") {
              event.preventDefault(); // Enter must not submit the whole form
              add(text);
            }
          }}
          onBlur={() => add(text)}
        />
        <button
          type="button"
          onClick={() => add(text)}
          disabled={full || !text.trim()}
          aria-label="Add"
          className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-border transition-colors hover:bg-accent disabled:opacity-40"
        >
          <Plus className="size-4" />
        </button>
      </div>
      {values.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {values.map((value) => (
            <li key={value}>
              <button
                type="button"
                onClick={() => onChange(values.filter((v) => v !== value))}
                aria-label={`Remove ${value}`}
                className="flex items-center gap-1.5 rounded-full border border-border bg-secondary py-1.5 pr-2.5 pl-3.5 text-sm transition-colors hover:border-destructive hover:text-destructive"
              >
                {value} <X className="size-3.5" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
