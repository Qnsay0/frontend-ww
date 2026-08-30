export default async function UsersPage() {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return (
    <div>
      <h1>Lista użytkowników</h1>
      <ul>
        <li>
          <a href="/users/1">Użytkownik 1</a>
        </li>
        <li>
          <a href="/users/2">Użytkownik 2</a>
        </li>
        <li>
          <a href="/users/999">Użytkownik 420</a>
        </li>
      </ul>
    </div>
  );
}
