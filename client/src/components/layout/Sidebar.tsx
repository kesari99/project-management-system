import { cn } from "@/lib/utils";
import { useState } from "react";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "flex flex-col border shrink-0 h-screen transition-[width] duration-200",
        collapsed ? "w-[64px]" : "w-[240px]",
      )}
    ></aside>
  );
}
