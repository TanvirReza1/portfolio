"use client";

import { useEffect, useState } from "react";

export default function Loader() {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHide(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (hide) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black">
      <div className="flex flex-col items-center gap-4">
        <span className="text-white text-2xl font-semibold tracking-widest">
          TANVIR
        </span>

        <div className="w-40 h-[2px] bg-white/20 overflow-hidden">
          <div className="h-full w-1/2 bg-white animate-loader" />
        </div>
      </div>
    </div>
  );
}
