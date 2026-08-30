"use client";
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="text-red-700 p-5 ">
      <h2>Coś poszło nie tak!</h2>
      <p>{error.message}</p>
      <button
        onClick={() => reset()}
        className="px-1 py-0.5 mt-3 cursor-pointer"
      >
        Spróbuj ponownie
      </button>
    </div>
  );
}
