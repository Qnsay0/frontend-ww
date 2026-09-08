"use client";
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col gap-3 justify-center items-center">
      An error occurred: {error.message}
      <button
        className="px-4 py-2 bg-amber-200"
        onClick={() => {
          reset();
        }}
      >
        Try again!
      </button>
    </div>
  );
}
