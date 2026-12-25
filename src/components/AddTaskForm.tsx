export default function AddTaskForm({
  onAddCardClose,
}: {
  onAddCardClose: () => void;
}) {
  return (
    <div className="bg-linear-to-r from-blue-500 to-cyan-500 w-[95%] border border-cyan-700 rounded-2xl mt-2 p-2 text-zinc-700 animate-translate-down">
      <h2 className="font-bold text-xl">Add a new Card:</h2>
      <div className="relative flex justify-between gap-2 mt-2">
        <label htmlFor="title" className="font-bold">
          Tags:
        </label>
        <input
          type="text"
          name="Card Title"
          id="title"
          className="w-[65%] bg-linear-to-r from-blue-100 to-cyan-100 rounded-lg px-2 py-0.5"
        />
        <button className="absolute right-2 top-0.5 hover:scale-120 active:scale-120 cursor-pointer">&#10010;</button>
      </div>
      <div className="flex justify-end mt-2">
        <ul className="flex justify-end flex-wrap gap-0.5 w-[65%]">
          <li className="bg-green-500 rounded-2xl p-2 text-xs">
            <span>Marketing</span>
            <button className="ml-1 cursor-pointer hover:scale-120 active:scale-120">
              &#10006;
            </button>
          </li>
          <li className="bg-orange-500 rounded-2xl p-2 text-xs">
            <span>Science</span>
            <button className="ml-1 cursor-pointer hover:scale-120 active:scale-120">
              &#10006;
            </button>
          </li>
        </ul>
      </div>
      <div className="flex justify-between gap-2 mt-2">
        <label htmlFor="title" className="font-bold">
          Title:
        </label>
        <input
          type="text"
          name="Card Title"
          id="title"
          className="w-[65%] bg-linear-to-r from-blue-100 to-cyan-100 rounded-lg px-2 py-0.5"
        />
      </div>
      <div className="flex justify-between gap-2 mt-2">
        <label htmlFor="title" className="font-bold">
          Description:
        </label>
        <textarea
          name="Card Title"
          id="title"
          className="w-[65%] bg-linear-to-r from-blue-100 to-cyan-100 rounded-lg px-2 py-0.5"
        />
      </div>
      <div className="flex justify-between gap-2 mt-2">
        <label htmlFor="title" className="font-bold">
          Due Time:
        </label>
        <input
          type="date"
          name="Card Title"
          id="title"
          className="w-[65%] bg-linear-to-r from-blue-100 to-cyan-100 rounded-lg px-2 py-0.5"
        />
      </div>
      <div
        className="flex justify-end gap-2 mt-2 font-bold"
      >
        <button onClick={onAddCardClose} className="bg-linear-to-r from-red-400 to-red-500 border border-cyan-700 rounded-xl p-1 cursor-pointer hover:scale-105 active:scale-105">
          Cancel
        </button>
        <button className="bg-linear-to-r from-green-400 to-green-500 border border-cyan-700 rounded-xl p-1 cursor-pointer hover:scale-105 active:scale-105">
          Add
        </button>
      </div>
    </div>
  );
}
