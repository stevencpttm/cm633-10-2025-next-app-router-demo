"use client";

import { useState } from "react";

export default function () {
  const [count, setCount] = useState(10);

  const increment = () => {
    setCount(count + 1);
  };

  return (
    <div className="flex items-center gap-x-4">
      <span className="text-6xl font-bold">{count}</span>
      <button
        className="px-8 py-4 text-2xl bg-blue-500 rounded-xl text-white shadow"
        onClick={increment}
      >
        Increment
      </button>
    </div>
  );
}
