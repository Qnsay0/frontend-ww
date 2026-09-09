import { User } from "../types/User";
import { UserProfileCard } from "./UserProfileCard";

export const MOCK_USERS: User[] = [
  {
    id: "1",
    name: "Adam Romanowicz",
    role: "Backend Developer",
    description: "Tutaj jakis tekst",

    gamer: true,
  },
  {
    id: "2",
    name: "Agata Fagata",
    role: "Frontend",
    description: "Tutaj jakis tekst",
    gamer: true,
  },
  {
    id: "3",
    name: "Marcin Dlugilu",
    description: "jakis tekst",
    role: "Devops",
    gamer: false,
  },
];

export function UserProfileList() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4 px-12">
      {MOCK_USERS.map((user) => (
        <UserProfileCard key={user.id} user={user} />
      ))}
    </div>
  );
}
