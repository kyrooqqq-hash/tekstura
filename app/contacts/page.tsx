import Link from "next/link";

export default function Contacts() {
    return(
        <div className="bg-white flex flex-col w-full h-full justify-center text-center text-black px-[80px] py-[120px] gap-[48px]">
            <h1 className="text-[32px]">Контакты</h1>
            <div className="text-[16px] flex flex-col gap-[24px] text-[#636361]">
                <div className="">
                    <p>Группа в Вконтакте</p>
                    <Link href="https://www.figma.com" target="blank" className="text-[#0000C5] underline">https://www.figma.com</Link>
                </div>
                <div>
                    <p>Telegram-канал с новостями</p>
                    <Link href="https://www.figma.com" target="blank" className="text-[#0000C5] underline">https://www.figma.com</Link>
                </div>
                <div>
                    <p>Страница в другой соцсети</p>
                    <Link href="https://www.figma.com" target="blank" className="text-[#0000C5] underline">https://www.figma.com</Link>
                </div>
                <div>
                    <p>Наша почта для связи</p>
                    <Link href="https://www.figma.com" target="blank" className="text-[#0000C5] underline">https://www.figma.com</Link>
                </div>
            </div>
        </div>
    );
}