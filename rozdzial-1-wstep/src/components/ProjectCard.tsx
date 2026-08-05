import { useState } from "react";

interface Technology {
  id: string; // np. UUID lub unikalny hash
  name: string;
}

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: Technology[];
}



export default function ProjectCard (props: ProjectCardProps) {
    const [state, setState] = useState(false)

    return (
        <div className="bg-[#F4F4F6] flex flex-col justify-between items-start rounded-2xl shadow-sm w-[400px] p-[0.5em] gap-[1em]">
        
        <div className="flex flex-col gap-[1em] rounded-2xl p-[1.5em] bg-[#FFFFFF] flex-2 justify-between">
            <div className="flex flex-col gap-[0.5em]">
                <p className="font-bold">Zadanie #1</p>
            <h2 className="text-slate-900 font-medium text-2xl">{props.title}</h2>
            <p className="text-[#A1A1AA]">{props.description}</p>
            </div>

            <div className="flex flex-col">
            <ul className="flex flex-row flex-wrap items-start gap-[0.5em]">
                {props.technologies.map((element) => (
                <li 
                    key={element.id} 
                    className="px-[1em] py-[0.35em] rounded-2xl bg-[#F0F0F3] text-[#A1A1AA]"
                >
                    {element.name}
                </li>
                ))}
            </ul>
            </div>
        </div>

        <div className="flex flex-col justify-end items-end w-full p-[0.5em] flex-1">
            <button
                className={`p-[0.8em] w-full rounded-2xl text-white ${state ? "bg-[#000000]" : "bg-[#47b881]"}`}
                onClick={() => setState(!state)}
                >
                {state ? "W trakcie" : "Ukończone"}
            </button>
        </div>

        </div>
    )
    
}