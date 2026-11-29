import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-white flex flex-col">
      <hr/>
      <div className="w-full flex flex-row justify-between items-center px-[16px] py-10 max-md:flex-col max-md:gap-6">
        <div className="max-md:text-center max-md:w-full">
          <Link href="/" className="text-black text-[16px]">© ТЕКСТУРА</Link>
        </div>
        
        <nav className="flex flex-row justify-end gap-[24px] text-black max-md:flex-col max-md:items-center max-md:justify-center max-md:w-full">
          <Link href="/contacts">Контакты</Link>
          <Link href="/return">Возврат</Link>
          <Link href="/Oferta">Оферта</Link>
          <Link href="/about">О нас</Link>
          <Link href="/Loockbook">Lookbook</Link>
        </nav>
        <div></div>
      </div>
    </footer>
  );
}