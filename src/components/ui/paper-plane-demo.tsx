"use client";

import * as React from "react";
import { PaperPlane } from "@/components/ui/paper-plane";

export default function PaperPlaneDemo() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center overflow-clip bg-[#efece4] px-4 py-12 dark:bg-[#121214]">
      <div className="w-full max-w-md">
        <PaperPlane to="SK STYLES" accent="#e63946" onSubmit={(d) => console.log("letter", d)} />
      </div>
      <p className="mt-3 text-center text-[11px] text-neutral-500">1 of 1 · write a letter, hit Fold &amp; send</p>
    </div>
  );
}
