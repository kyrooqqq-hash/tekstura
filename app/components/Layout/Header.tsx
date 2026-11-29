'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import Korzina from '../UI/Korzina_one';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="relative">
      <header className="bg-white flex justify-between px-[16px] items-center p-4">
        <button onClick={() => setIsMenuOpen(true)} className="cursor-pointer p-1">
          <Image
            src="/menu.svg"
            alt="asd"
            width={24}
            height={24}
          />
        </button>

        <Link href="/" className="text-black text-[18px] font-medium">
          ТЕКСТУРА
        </Link>

        <Korzina/>
        
      </header>
      <hr />
      {isMenuOpen && (
        <div
          onClick={closeMenu}
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm transition-all cursor-pointer"
        />
      )}
      <div
        className={`fixed top-0 left-0 h-full w-[80%] max-w-[320px] bg-white z-50 shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col text-center text-[16px] gap-[32px] py-[48px]">
          <p className="font-bold text-black">МЕНЮ</p>
          <div className="flex flex-col gap-[16px] text-black">
            <Link href="/contacts" onClick={closeMenu}>Контакты</Link>
            <Link href="/return" onClick={closeMenu}>Возврат</Link>
            <Link href="/Oferta" onClick={closeMenu}>Оферта</Link>
            <Link href="/about" onClick={closeMenu}>О нас</Link>
            <Link href="/Loockbook" onClick={closeMenu}>Lookbook</Link>
          </div>
        </div>
      </div>
    </div>
  );
}