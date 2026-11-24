import Image from "next/image";
import Link from "next/link";
import menu_img from "@/public/menu.svg"
import bag_img from "@/public/shopping-bag.svg"

export default function Header() {
    return (
        <div>
            <div className="bg-white flex justify-between px-[16px] items-center p-4">
                <Link href="#">
                    <Image
                        src={menu_img}
                        alt=""
                        width="24px"
                        height="24px"
                    />
                </Link>
                <Link href="/" className="text-black text-[18px]">ТЕКСТУРА</Link>
                <Link href="#">
                    <Image
                        src={bag_img}
                        alt=""
                        width="24px"
                        height="24px"
                    />
                </Link>
            </div>  
            <hr />
        </div>
        
    );
}