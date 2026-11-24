import Image from 'next/image';
import Link from 'next/link';
import { Product, products } from '@/app/data/products';

export default function Card({ product }: { product: Product }) {
  return (
    <div className="flex flex-col w-full">
      <Link href={`/Card/${product.id}`}>
        <div className="relative w-full aspect-[4/5] rounded-sm mb-4">
          <Image
            src={product.image_one}
            alt={product.name}
            fill
            className="object-cover rounded-2xl"
          />
        </div>
        <div className="flex justify-between items-start gap-4 px-1">
          <p className="text-sm text-black font-medium">{product.name}</p>
          <p className="text-sm text-black font-medium">
            {product.price.toLocaleString('ru-RU')} ₽
          </p>
        </div>
      </Link>
      
    </div>
  );
}