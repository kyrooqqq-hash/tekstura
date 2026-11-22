import Image from "next/image";
import Header from "./components/Layout/Header";
import Footer from "./components/Layout/Footer";

export default function Home() {
  return (
    <div className="flex flex-col bg-white py-[48px] gap-[64px]">
      <div>
        <h1 className="text-center text-[100px] text-black">ТЕКСТУРА</h1>
        <h1 className="text-center text-[16px] text-black">MOSCOW</h1>
      </div>
      <p className="text-black text-[16px] text-center">
        <span className="font-bold">ТЕКСТУРА</span> - Бренд одежды, который не боится размывать границы между <br />
        материалами и текстурами. Каждое изделие — это шанс заявить о себе, <br />
        выразить личность через необычные сочетания и уникальные силуэты. <br />
      </p>
    </div>
  );
}
