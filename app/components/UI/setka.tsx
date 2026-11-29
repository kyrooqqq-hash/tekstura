'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function SizeGuide() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => setIsOpen(true)}
        className="text-[16px] text-[#0000C5] underline cursor-pointer"
      >Размерная сетка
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
          <h2 className="text-[18px] font-medium text-black">Размерная сетка</h2>
        </div>
        <div className="flex flex-col gap-[16px] p-2">
            <div>
                <Image
                    src='/Table.jpg'
                    alt='asd'
                    width={624}
                    height={280}
                />    
            </div>
          

          <p className="text-[16px] text-[#636361]">
            Lorem ipsum dolor sit amet consectetur. Pretium vel quis sed at eget hendrerit ornare et. Donec et ut netus consequat orci nunc nibh. Convallis et integer malesuada auctor massa orci morbi volutpat fusce. Non accumsan tortor sit egestas sollicitudin tincidunt arcu integer elementum.
          </p>
        </div>
      </div>
    </div>
  );
}