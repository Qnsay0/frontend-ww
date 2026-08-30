import Link from "next/link";
export default function Navigation() {
  return (
    <nav className="flex flex-row justify-between px-5 py-2">
      <h1>Routing</h1>
      <div className="flex flex-row gap-5">
        <Link href={"/"}>Strona główna</Link>
        <Link href={"/users"}>Lista uzytkowników</Link>
      </div>
    </nav>
  );
}
