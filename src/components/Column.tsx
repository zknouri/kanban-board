import { useState } from "react";

import AddTaskForm from "./AddTaskForm";
import TaskCard from "./TaskCard";

export default function Column({
  columnName,
  columnRef,
}: {
  columnName: string;
  columnRef?: React.RefObject<HTMLUListElement | null>;
}) {
  const [isAddCardOpen, setIsAddCardOpen] = useState<boolean>(false);

  function addCardCloseHandler(): void {
    setIsAddCardOpen(false);
  }

  return (
    <section
      ref={columnRef}
      className="bg-linear-to-r from-blue-100 to-cyan-100 rounded-2xl text-zinc-700 min-w-78 max-w-3xl max-h-[calc(100vh-14rem)] mt-4 border border-cyan-700 pb-2 overflow-y-auto scrollbar-none snap-y snap-mandatory scroll-smooth"
    >
      <div className="sticky top-0 z-10 flex justify-center items-center bg-linear-to-r from-blue-300 to-cyan-300 rounded-t-2xl h-10 border-b border-cyan-700">
        <h2 className="text-center font-extrabold text-2xl">{columnName}</h2>
        <button
          onClick={() => {
            setIsAddCardOpen(true);
          }}
          className="absolute right-1 bg-linear-to-r from-blue-400 to-cyan-400 text-sinc-700 font-bold hover:scale-105 active:scale-105 rounded-t-xl rounded-bl-xl p-1 cursor-pointer border border-cyan-700"
        >
          <span className="border-r-2 border-cyan-700 p-1.5">&#10010;</span> Add
        </button>
        <p className="absolute text-zinc-600 left-1">10 cards</p>
      </div>
      <div className="flex flex-col items-center">
        {isAddCardOpen ? (
          <AddTaskForm onAddCardClose={addCardCloseHandler} />
        ) : (
          ""
        )}
        <TaskCard />
        <TaskCard />
        <TaskCard />
        <TaskCard />
        <TaskCard />
        <TaskCard />
        <TaskCard />
      </div>
    </section>
  );
}
