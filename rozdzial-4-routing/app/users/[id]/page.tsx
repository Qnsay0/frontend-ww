import { notFound } from "next/navigation";

export default async function UserProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  const { id } = resolvedParams;

  if (parseInt(id) > 100) {
    notFound();
  }

  return (
    <div>
      <h1>Profil użytkownika</h1>
      <p>ID wybranego użytkownika: {id}</p>
    </div>
  );
}
