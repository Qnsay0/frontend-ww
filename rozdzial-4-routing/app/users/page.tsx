import Link from "next/link";
export default async function UsersList() {
  await new Promise((resolve) => {
    setTimeout(resolve, 3000);
  });
  //   throw new Error("To jest blad testowy");
  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col justify-center items-center">
      <h1 className="font-bold text-4xl">User Dashboard</h1>
      <p className="text-neutral-500">Search for users to view details!</p>
      <ul>
        <li>
          <Link href={"/users/1"}>User 1</Link>
        </li>
        <li>
          <Link href={"/users/2"}>User 2</Link>
        </li>
      </ul>
    </div>
  );
}
