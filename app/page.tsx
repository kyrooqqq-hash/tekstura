import Image from "next/image";
import Header from "./components/Layout/Header";
import Footer from "./components/Layout/Footer";
import Card from "./components/UI/Card";
import { products } from "./data/products";

export default function Home() {
  return (
    <div className="flex flex-col bg-white py-[48px] gap-[64px] px-[16px]">
      <div>
        <h1 className="text-center text-[100px] text-black">ТЕКСТУРА</h1>
        <h1 className="text-center text-[16px] text-black">MOSCOW</h1>
      </div>
      <div className="max-w-2xl mx-auto">
        <p className="text-black text-[16px] text-center">
          <span className="font-bold">ТЕКСТУРА</span> - Бренд одежды, который не боится размывать границы между
          материалами и текстурами. Каждое изделие — это шанс заявить о себе,
          выразить личность через необычные сочетания и уникальные силуэты.
        </p>
      </div>
      
      <div className="grid grid-cols-3 gap-8">
        {products.map((product) => (
          <Card key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
