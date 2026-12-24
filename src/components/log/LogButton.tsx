"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLog } from "@/components/log/LogProvider";

// A button that opens the Log window (used where the page itself is a server component).
export default function LogButton({ className, label = "Log a film" }: { className?: string; label?: string }) {
  const { openLog } = useLog();
  return (
    <Button variant="outline" onClick={() => openLog()} className={className}>
      <Plus /> {label}
    </Button>
  );
}
