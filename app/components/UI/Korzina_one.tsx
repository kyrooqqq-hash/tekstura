'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Korzina() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setIsOpen(true)} className='cursor-pointer'>
        <Image
            src="/shopping-bag.svg"
            alt='asd'
            width={24}
            height={24}
        />
      </button>
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm cursor-pointer"
        />
      )}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-[450px] bg-white z-50 shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-center py-[24px]">
          <h2 className="text-[18px] font-medium text-black">Корзина</h2>
        </div>
        <div className='text-black text-[16px] flex flex-col h-full justify-center items-center'>
            <p>Корзина пуста</p>
        </div>
      </div>
    </div>
  );
}