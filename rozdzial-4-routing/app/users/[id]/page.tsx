import { notFound } from "next/navigation";

const userDatabase = [{ id: "1", name: "Adam", surname: "Marucha" }];
export default async function User({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const userId = (await params).id;
  const user = userDatabase.find((u) => u.id === userId);
  if (!user) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-2 justify-center items-center">
      <h1>Name: {user.name}</h1>
      <h1>Surname: {user.surname}</h1>
      <h1>User ID: {user.id}</h1>
    </div>
  );
}
