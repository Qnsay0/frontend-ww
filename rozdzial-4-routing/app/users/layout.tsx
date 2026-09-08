export default function UsersLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
  stats: React.ReactNode;
}) {
  return (
    <div className="flex gap-6">
      <div className="flex-1">{children}</div>
      {modal}
    </div>
  );
}
