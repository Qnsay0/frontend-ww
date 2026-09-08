import Link from "next/link";
export default function UserNotFound() {
  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col gap-3 justify-center items-center">
      <h1 className="font-bold text-4xl text-red-600">
        Nie znaleziono uzytkownika
      </h1>
      <Link className="px-4 py-2 rounded-xl bg-neutral-200" href={"/users"}>
        Wroc do listy uzytkownikow
      </Link>
    </div>
  );
}
