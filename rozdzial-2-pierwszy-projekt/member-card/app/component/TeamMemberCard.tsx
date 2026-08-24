import { ButtonGetInTouch, ButtonMail } from "./Button";
interface TeamMemberCardProps {
  name: string;
  role: string;
  bio: string;
  skills: string[];
}

export default function TeamMemberCard(props: TeamMemberCardProps) {
  return (
    <div className="bg-white max-w-90 flex flex-col gap-5 rounded-4xl shadow-2xl p-5">
      <div className="bg-gray-300 w-full h-62.5 rounded-4xl"></div>
      <div className="flex flex-col gap-2">
        <div className="flex flex-row justify-start items-center gap-4">
          <div className="w-10 h-10 bg-gray-400 rounded-xl"></div>
          <div className="text-[14px] m-0 p-0">
            <h1 className="text-black font-semibold leading-tight">
              {props.name}
            </h1>
            <p className="text-[#A1A1AA] leading-tight">{props.role}</p>
          </div>
        </div>
        <div className="flex flex-row gap-2">
          {props.skills.map((skill) => (
            <span
              className=" text-[13px] rounded-3xl px-2 py-0.5 text-[#66666b] bg-[#f1f1f7]"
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
