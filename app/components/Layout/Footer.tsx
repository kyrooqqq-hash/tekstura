import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-white flex flex-col">
      <hr/>
      <div className="w-full grid grid-cols-3 items-center px-[16px] py-10">
        <Link href="/" className="text-black text-[16px]">© ТЕКСТУРА</Link>
        <nav className="flex justify-center gap-[24px] text-black">
          <Link href="#">Контакты</Link>
          <Link href="#">Возврат</Link>
          <Link href="#">Оферта</Link>
          <Link href="#">О нас</Link>
          <Link href="#">Lookbook</Link>
        </nav>
        <div></div>
      </div>
    </footer>
  );
}