'use client';

import { useState } from 'react';
import Image from 'next/image';

interface ProductGalleryProps {
  images: string[];
  name: string;
}

export default function ProductGallery({ images, name }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="flex flex-row gap-[128px] w-full items-center">
      <div className="flex flex-col gap-3">
        {images.map((img, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`rounded-[10px] border-2 p-0.5 ${
              activeIndex === index 
                ? 'border-blue-600' 
                : 'border-transparent hover:border-gray-300'
            }`}
          >
            <Image className='rounded-md'
              src={img}
              alt="asdasd"
              width={54}
              height={78}
            />
          </button>
        ))}
      </div>
      <div className="relative rounded-2xl w-[550] h-[700] overflow-hidden">
        <Image
          src={images[activeIndex]}
          alt={name}
          fill
          className=' object-cover'
        />
      </div>

    </div>
  );
}