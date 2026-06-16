"use client";

import { useState, useTransition } from "react";
import { type ModuleDefinition } from "@/lib/modules";
import { toggleModuleAction } from "./actions";

interface ModuleToggleCardProps {
  module: ModuleDefinition;
  enabled: boolean;
}

export function ModuleToggleCard({ module: mod, enabled: initialEnabled }: ModuleToggleCardProps) {
  const [enabled, setEnabled] = useState(initialEnabled);
  const [isPending, startTransition] = useTransition();

  function handleToggle() {
    const next = !enabled;
    setEnabled(next);
    startTransition(async () => {
      await toggleModuleAction(mod.key, next);
    });
  }

  return (
    <div
      className={`bg-white rounded-xl border p-5 transition-all ${
        enabled ? "border-gray-200" : "border-gray-100 opacity-60"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{mod.icon}</span>
          <div>
            <h3 className="font-semibold text-gray-900">{mod.label}</h3>
            <p className="text-xs text-gray-500 mt-0.5">{mod.description}</p>
          </div>
        </div>
        <button
          onClick={handleToggle}
          disabled={isPending}
          aria-label={`Toggle ${mod.label}`}
          className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 mt-0.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
            enabled ? "bg-blue-600" : "bg-gray-300"
          } ${isPending ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
        >
          <span
            className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
              enabled ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </button>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span
          className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${
            enabled
              ? "bg-green-50 text-green-700"
              : "bg-gray-100 text-gray-500"
          }`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${enabled ? "bg-green-500" : "bg-gray-400"}`} />
          {enabled ? "Active" : "Disabled"}
        </span>
        {isPending && <span className="text-xs text-gray-400">Saving…</span>}
      </div>
    </div>
  );
}
