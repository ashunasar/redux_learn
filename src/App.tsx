import { useDispatch, useSelector } from "react-redux";
import { type Todo } from "./features/todo/todoSlice";
import { removeTodo } from "./features/todo/todoSlice";
import { Trash } from "lucide-react";
import AddTodo from "./module/todo/views/addTodo";

function App() {
  const todos: Todo[] = useSelector((state) => state);

  const dispatch = useDispatch();

  return (
    <div className="bg-gray-500 h-screen items-center flex flex-col p-10">
      <h1 className="text-5xl font-extrabold text-white">Todo App</h1>

      <h1 className="text-5xl font-extrabold text-white my-5 ">
        Total Todos : {todos.length}
      </h1>

      <AddTodo />

      <div className="flex flex-col w-[80%] bg-red-0">
        {todos.map((todo: { id: string; title: string }) => (
          <div key={todo.id} className="flex m-2">
            <div
              key={todo.id}
              className="bg-white p-4 rounded shadow flex-1 mr-2"
            >
              {todo.title}
            </div>
            <button
              className="rounded-md bg-red-500 p-2.5 border border-transparent text-center text-sm text-white transition-all shadow-sm hover:shadow-lg focus:bg-slate-700 focus:shadow-none active:bg-slate-700 hover:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
              type="button"
              onClick={() => dispatch(removeTodo(todo.id))}
            >
              <Trash />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
