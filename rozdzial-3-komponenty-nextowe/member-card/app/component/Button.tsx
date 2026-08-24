import { IoMailOutline } from "react-icons/io5";
import Link from "next/link";

export function ButtonGetInTouch() {
  return (
    <Link
      href="https://solvro.pwr.edu.pl/pl/"
      target="_blank"
      className="flex flex-4 cursor-pointer w-full bg-black text-white py-2.5 rounded-4xl justify-center text-[14px]"
    >
      <p>Get in Touch</p>
    </Link>
  );
}

export function ButtonMail() {
  return (
    <button className="flex justify-center items-center flex-1 cursor-pointer  bg-black text-white  rounded-4xl text-[14px]">
      <IoMailOutline className="text-[18px]"></IoMailOutline>
    </button>
  );
}
