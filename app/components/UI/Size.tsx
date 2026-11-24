'use client';
import { useState } from 'react';

export default function Size() {
  const [selected, setSelected] = useState<string | null>(null);
  const sizes = ['S', 'M', 'L'];

  return (
    <div className="flex gap-[16px]">
      {sizes.map((size) => (
        <button
          key={size}
          onClick={() => setSelected(size)}
          className={`flex items-center justify-center rounded-2xl border-2 cursor-pointer transition-colors p-3 aspect-square ${
            selected === size ? 'border-[#0000C5]' : 'border-black'
          }`}
        >
          {size}
        </button>
      ))}
    </div>
  );
}