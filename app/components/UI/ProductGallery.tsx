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
    <div className="flex flex-col-reverse md:flex-row gap-4 md:gap-[128px] w-full items-center">
      <div className="hidden md:flex flex-col gap-3">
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
      <div className="relative w-full max-w-[550px] aspect-[3/4] md:h-[700px] md:aspect-auto rounded-2xl overflow-hidden bg-gray-50">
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