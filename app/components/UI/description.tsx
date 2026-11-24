'use client';

import { useState } from 'react';

interface Description {
  description: string;
  sostav: string;
  uhod: string;
  delivery: string;
}

export default function Description({ description, sostav, uhod, delivery}: Description) {
  const [activeDescription, setActiveDescription] = useState('Описание');

  const tabs = ['Описание', 'Состав', 'Уход', 'Доставка'];
  const asdasd = () => {
    switch (activeDescription) {
      case 'Описание': return description;
      case 'Состав': return sostav;
      case 'Уход': return uhod;
      case 'Доставка': return delivery;
    }
  };

  return (
    <div className="flex flex-col gap-[24px] max-w-[550px]">
      <div className="flex flex-row gap-[48px]">
        {tabs.map((des) => (
          <button
            key={des}
            onClick={() => setActiveDescription(des)}
            className={`text-[16px] transition-colors cursor-pointer ${
              activeDescription === des
                ? 'text-black font-medium'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            {des}
          </button>
        ))}
      </div>

      <div className="text-gray-500 text-[16px]">
        <p>{asdasd()}</p>
      </div>
    </div>
  );
}