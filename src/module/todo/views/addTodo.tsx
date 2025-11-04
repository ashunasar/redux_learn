import { useState } from "react";
import { addTodo } from "../../../features/todo/todoSlice";
import { useDispatch } from "react-redux";

function AddTodo() {
  const [title, setTitle] = useState("");

  const dispatch = useDispatch();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() === "") {
      alert("Please enter a todo title");
      return;
    }
    dispatch(addTodo(title));
    setTitle("");
  };

  return (
    <div className="p-2 w-[80%] my-5">
      <form onSubmit={handleSubmit} className="flex items-center gap-4">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter Todo..."
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-white text-white"
        />
        <button
          type="submit"
          className="py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:ring-2 focus:ring-blue-500 focus:outline-none whitespace-nowrap px-4"
        >
          Add Todo
        </button>
      </form>
    </div>
  );
}

export default AddTodo;
