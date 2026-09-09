export default async function UsersPage() {
  // Wstrzymanie na serwerze
  // await new Promise((resolve) => {
  //   setTimeout(resolve, 2000);
  // });

  return (
    <div className=" min-h-[calc(100vh-80px)] flex flex-col justify-center items-center">
      <h1 className="text-6xl uppercase font-bold">Zadanie 4</h1>
      <p>Bartłomiej Klimek</p>
    </div>
  );
}
