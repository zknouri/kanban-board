import logo from "../assets/img/logo.png";

export default function Header({
  toDoRef,
  inProgressRef,
  doneRef,
}: {
  toDoRef: React.RefObject<HTMLUListElement | null>;
  inProgressRef: React.RefObject<HTMLUListElement | null>;
  doneRef: React.RefObject<HTMLUListElement | null>;
}) {
  return (
    <header className="flex flex-col items-center">
      <img src={logo} alt="" className="size-24" />
      <nav className="list-none flex justify-center items-center gap-4 font-bold w-[96%] h-10 bg-linear-to-r from-blue-100 to-cyan-100 text-[#12baba] rounded-2xl border border-cyan-700">
        <li
          onClick={() =>
            toDoRef.current?.scrollIntoView({ block: 'center', behavior: "smooth" })
          }
          className="hover:text-shadow-lg active:text-shadow-lg text-shadow-cyan-500/50 cursor-pointer"
        >
          To Do
        </li>
        <li className="border-r-2 border-zinc-700 h-4"></li>
        <li
          onClick={() =>
            inProgressRef.current?.scrollIntoView({ block: 'center', behavior: "smooth" })
          }
          className="hover:text-shadow-lg active:text-shadow-lg text-shadow-cyan-500/50 cursor-pointer"
        >
          In Progress
        </li>
        <li className="border-l-2 border-zinc-700 h-4"></li>
        <li
          onClick={() =>
            doneRef.current?.scrollIntoView({ block: "center", behavior: "smooth" })
          }
          className="hover:text-shadow-lg active:text-shadow-lg text-shadow-cyan-500/50 cursor-pointer"
        >
          Done
        </li>
      </nav>
    </header>
  );
}
