import Link from "next/link";

export default function Navigation() {
  return (
    <div className="w-full flex flex-row justify-between py-2 px-4">
      <h1>Zadanie 4</h1>

      <ul className="flex flex-row gap-5">
        <li>
          <Link href="/">Home Page</Link>
        </li>
        <li>
          <Link href="/users">Users list</Link>
        </li>
      </ul>
    </div>
  );
}
