import Image from "next/image";
import Link from "next/link";

export default function About() {
    return(
        <div className="px-4 md:px-[80px] py-10 md:py-[120px] flex flex-col md:flex-row items-center gap-10 md:gap-64 w-full justify-center bg-white text-black text-[16px]">
            <div className="flex flex-col gap-[16px] w-full md:w-1/2">
                <hr className="w-[64px] border-t-2 border-black"/>
                <p className="w-full md:max-w-[600px] leading-relaxed">Молодой бренд одежды, основанный в 2024 году в Москве. <br /> <br />
                    Bibendum donec purus sagittis lorem suspendisse. Sagittis vulputate purus etiam ac scelerisque ac habitant maecenas. Vulputate bibendum 
                    ultrices egestas eget faucibus quis malesuada tellus tellus. Tellus diam lobortis neque velit. Sed elit laoreet adipiscing proin quis quis nunc ornare mi. <br /> <br />
                    Nisi quis turpis vulputate tincidunt nisl nullam et morbi tempus. Congue lacus orci orci enim ultrices ipsum adipiscing.
                    Donec scelerisque felis et nec ac est id. Semper blandit sit a magnis arcu eget. Ornare dui mauris diam ultricies. 
                    Ultrices eros fringilla cursus ullamcorper rhoncus in suspendisse. Duis suspendisse feugiat aliquam eget venenatis ut ut 
                    sagittis dignissim. Tortor dictum morbi gravida non. Imperdiet a odio volutpat ac. Egestas elementum malesuada ipsum lobortis eu 
                    vitae tristique. Vivamus rhoncus sit bibendum auctor tincidunt volutpat. Donec eget vitae morbi sed sit. Et tempor nibh viverra pulvinar 
                    id egestas netus.
                </p>    
            </div>
            
            <div className="relative w-full max-w-[400px] md:max-w-none md:w-[616px] aspect-square md:aspect-auto md:h-[616px] overflow-hidden rounded-2xl">
                <Image
                    src="/iggg.jpg"
                    alt="О нас"
                    fill
                    className="object-cover"
                />
            </div>
        </div>
    );
}