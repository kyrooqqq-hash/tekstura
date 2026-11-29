'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Korzina_two() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setIsOpen(true)} className="w-full max-w-full bg-black text-white py-4 px-6 rounded-2xl flex items-center justify-center cursor-pointer">
        В корзину
      </button>
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm cursor-pointer"
        />
      )}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-[450px] p-[24px] gap-[24px] bg-white z-50 shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-center">
          <h2 className="text-[18px] font-medium text-black">Корзина</h2>
        </div>
        <div className='text-black text-[16px] flex flex-col gap-[24px]'>
            <p className='text-[24px]'>Ваш заказ</p>
            <hr />
            <div className='flex flex-row gap-[16px] items-center'>
                <Image
                    src="/image182.jpg"
                    alt='asd'
                    width={64}
                    height={64}
                />
                <div className='flex flex-col'>
                    <p>Лонгслив Heavy Green</p>
                    <p className='text-[#636361]'>Размер: М</p>
                </div>
                <p className='ml-[48px]'>5000 ₽</p>
            </div>
            <hr />
            <div className='flex flex-row justify-between'>
                <p>Сумма:</p>
                <p>5000 ₽</p>    
            </div>
        </div>
        <div className='text-black flex flex-col gap-[24px]'>
            <div>
                <p>Ваше имя:</p>
                <input type="text" className='border-1 border-black rounded-2xl w-full h-[44px] text-black text-center'/>    
            </div>
            <div>
                <p>Ваш email:</p>
                <input type="text" className='border-1 border-black rounded-2xl w-full h-[44px] text-black text-center'/> 
            </div>
        </div>
        <div className='text-black flex flex-col gap-[24px]'>
            <p className='text-[24px]'>Доставка</p>
            <div>
                <p>Город:</p>
                <input type="text" className='border-1 border-black rounded-2xl w-full h-[44px] text-black text-center'/>    
            </div>
            <div>
                <p>ФИО:</p>
                <input type="text" className='border-1 border-black rounded-2xl w-full h-[44px] text-black text-center'/>    
            </div>
            <div>
                <p>Комментарий к заказу:</p>
                <input type="text" className='border-1 border-black rounded-2xl w-full h-[44px] text-black text-center'/>    
            </div>
        </div>
        <div>
            <div className='flex flex-row justify-between text-black font-bold'>
                <p>Итоговая сумма:</p>
                <p>5400 ₽</p>
            </div>
            <div className='w-full flex flex-col text-white bg-black text-center h-[44px] justify-center rounded-2xl'>
                <Link href="#">Оформить заказ</Link>    
            </div>
        </div>
      </div>
    </div>
  );
}