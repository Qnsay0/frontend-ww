import TeamMemberCard from "./component/TeamMemberCard";
import "./globals.css";

export default function Home() {
  const skillsTab = ["React", "TailwindCSS", "NextJS"];

  return (
    <div className="box-border min-h-dvh w-full gap-4 md:flex-row flex-wrap bg-gray-50 flex flex-col justify-center items-center">
      <TeamMemberCard
        name="Bartłomiej Klimek"
        role="Frontend developer"
        bio="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966,"
        skills={skillsTab}
      />
    </div>
  );
}
