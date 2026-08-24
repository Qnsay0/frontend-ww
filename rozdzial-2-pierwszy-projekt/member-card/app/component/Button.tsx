import { IoMailOutline } from "react-icons/io5";

export function ButtonGetInTouch() {
  return (
    <button className="flex-4 cursor-pointer w-full bg-black text-white py-2.5 rounded-4xl text-[14px]">
      Get in Touch
    </button>
  );
}

export function ButtonMail() {
  return (
    <button className="flex justify-center items-center flex-1 cursor-pointer  bg-black text-white  rounded-4xl text-[14px]">
      <IoMailOutline className="text-[18px]"></IoMailOutline>
    </button>
  );
}
