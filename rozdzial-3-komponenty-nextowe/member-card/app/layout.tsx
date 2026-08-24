import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "TeamMemberCard",
  description: "Custome team member card #2",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
