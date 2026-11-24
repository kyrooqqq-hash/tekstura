'use client';

import { useState } from 'react';

export default function ColorPicker() {
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const colors = ['#46557C', '#000000'];

  return (
    <div className="flex gap-4">
      {colors.map((col) => (
        <button
          key={col}
          onClick={() => setSelectedColor(col)}
          style={{ backgroundColor: col }}
          className={`w-[46px] h-[46px] rounded-[12px] cursor-pointer bg-clip-content p-1
            ${
              selectedColor === col
                ? 'border-2 border-[#0000C5]'
                : 'border-2 border-gray-300'
            }
          `}
        >

        </button>
      ))}
    </div>
  );
}