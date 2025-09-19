import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="text-base text-wrap flex w-full justify-between border-b-1 border-t-0 border-gray-700 px-2 py-4">
        <Link
        href="https://blocsoc.in">
        <Image className="flex flex-row border-2 border-gray-500 items-cente px-2 py-2
        text-cyan-700 hover:shadow-xl hover:shadow-teal-800 hover:border-cyan-700 hover:bg-cyan-100 transition-all duration-200"
        src="/BlocSoc.png"
        width={60}
        height={60}
        alt="BlocSoc IIT-D"/>
        </Link>
        <Link className="flex flex-row border-2 items-center border-gray-700 bg-neutral-200 px-4 py-2 
         hover:text-cyan-700 hover:shadow-xl hover:shadow-teal-800 hover:border-cyan-700 hover:bg-cyan-100 transition-all duration-200 
        text-center text-gray-700 font-hand text-xl tracking-wider" 
        href="https://lu.ma/2g8xznmg">
            REGISTER ON LUMA
            <div className=""/>
        </Link>
    </header>
  );
}
