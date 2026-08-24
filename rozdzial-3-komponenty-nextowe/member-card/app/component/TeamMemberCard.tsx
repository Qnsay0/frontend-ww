import { ButtonGetInTouch, ButtonMail } from "./Button";
import Image from "next/image";
import { Roboto } from "next/font/google";
import Script from "next/script";

interface TeamMemberCardProps {
  name: string;
  role: string;
  bio: string;
  skills: string[];
}

const roboto = Roboto({
  weight: "500",
  subsets: ["latin"],
});

export default function TeamMemberCard(props: TeamMemberCardProps) {
  return (
    <div className="bg-white max-w-90 flex flex-col gap-5 rounded-4xl shadow-2xl p-5">
      <Script id="page-alert">{`alert('Witaj na stronie TeamComponentView!');`}</Script>
      <div className="bg-gray-300 w-full h-62.5 rounded-4xl"></div>
      <div className="flex flex-col gap-2">
        <div className="flex flex-row justify-start items-center gap-4">
          <div className="rounded-xl ">
            <Image
              src="/avatar.jpg"
              alt="Zdjęcie profilowe"
              width={35}
              height={35}
              className="rounded-xl"
            />
          </div>
          <div className="text-[14px] m-0 p-0">
            <h1 className="text-black font-semibold leading-tight">
              {props.name}
            </h1>
            <p className="text-gray-400 leading-tight">{props.role}</p>
          </div>
        </div>
        <div className="flex flex-row gap-2">
          {props.skills.map((skill) => (
            <span
              className={`text-[13px] rounded-3xl px-2 py-0.5 text-gray-500 bg-gray-100 ${roboto.className}`}
              key={skill}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
      <div className="text-[14px]">{props.bio}</div>
      <div className="flex flex-row gap-2 h-10">
        <ButtonGetInTouch />
        <ButtonMail />
      </div>
    </div>
  );
}
