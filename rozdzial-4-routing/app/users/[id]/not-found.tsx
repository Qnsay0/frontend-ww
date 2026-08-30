import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h2>Błąd 404</h2>
      <p>Niestety, nie znaleziono takiego użytkownika w bazie.</p>
      <Link href="/users" style={{ textDecoration: "underline" }}>
        Wróć do listy użytkowników
      </Link>
    </div>
  );
}
