import { useRef, useState } from "react";

import Column from "./components/Column";
import Header from "./components/Header";

// Make Column customizable

function App() {
  const columnsContainerRef = useRef<HTMLDivElement | null>(null);
  const toDoRef = useRef<HTMLUListElement | null>(null);
  const inProgressRef = useRef<HTMLUListElement | null>(null);
  const doneRef = useRef<HTMLUListElement | null>(null);

  return (
    <>
      <Header
        toDoRef={toDoRef}
        inProgressRef={inProgressRef}
        doneRef={doneRef}
      />
      <main className="overflow-hidden min-h-[calc(100vh-14rem)]">
        <div
          ref={columnsContainerRef}
          className="flex gap-4 px-2 overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-none min-w-full"
        >
          <Column columnRef={toDoRef} columnName="To Do" />
          <Column columnRef={inProgressRef} columnName="In Progress" />
          <Column columnRef={doneRef} columnName="Done" />
        </div>
      </main>
    </>
  );
}

export default App;
