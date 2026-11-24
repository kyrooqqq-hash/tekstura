import Image from "next/image";
import Link from "next/link";
import ProductGallery from "@/app/components/UI/ProductGallery";
import { products } from "@/app/data/products";
import Size from "@/app/components/UI/Size";
import Color from "@/app/components/UI/Color";
import Description from "@/app/components/UI/description";

export const instant = false;

type Props = {
    params: Promise<{id: number}>;
};

export default async function CardPage({ params }: Props) {
    const { id } = await params
    const prod = products.find((f) => f.id === Number(id))
    
    if(!prod) {
        return (
            <div>
                <p>Извините, товар не найден</p>
            </div>
        );
    }

    const GalleryImage = [
        prod.image_one,
        prod.image_two,
        prod.image_three,
        prod.image_four
    ];

    return(
        <div className="bg-white w-full px-[16px] py-[48px] flex flex-row gap-[128px]">
            <div className="">
                <ProductGallery images={GalleryImage} name={prod.name}/>
            </div>
            <div className=" flex flex-col gap-[24px]">
                <div className="text-black">
                    <p className="text-[32px] leading-[1.2]">{prod.name}</p>
                    <p className=" text-[#636361]">SKU: SKU0010</p>
                </div>
                <div className="flex flex-col text-black italic">
                    <p className="text-[20px]">{prod.price}₽</p>
                </div>
                <hr className="w-[550px]" />
                <div className=" flex flex-col gap-[16px]">
                    <div className="text-black flex flex-col gap-[8px]">
                        <p className="text-[16px] font-bold">Размер</p>
                        <div className="text-[16px] flex">
                            <Size/>
                        </div>
                        <Link href="#" className="text-[#0000C5] underline">Размерная сетка</Link>    
                    </div>
                    <div className="text-black flex flex-col gap-[8px]">
                        <p className="text-[16px] font-bold">Цвета</p>
                        <div>
                            <Color/>
                        </div>
                    </div>
                </div>
                <hr className="w-[550px]" />
                <div>
                    <button className="text-white cursor-pointer text-[16px] flex items-center justify-center bg-black w-[550px] h-[48px] rounded-2xl">В корзину</button>
                </div>
                <hr className="w-[550px]" />
                <div>
                    <Description
                        description="Lorem ipsum dolor sit amet consectetur. Pretium vel quis sed at eget hendrerit ornare et. Donec et ut netus consequat orci nunc nibh. Convallis et integer malesuada auctor massa orci morbi volutpat fusce. Non accumsan tortor sit egestas sollicitudin tincidunt arcu integer elementum."
                        sostav="100% хлопок"
                        uhod="стирка"
                        delivery="Доставка курьерской службой СДЭК или Почта россии"
                    />
                </div>
            </div>
        </div>
    )
}