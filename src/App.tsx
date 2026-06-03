import Counter from "./features/counter/Counter";
import Todo from "./features/todo/Todo";
import TodoList from "./features/todo/TodoList";

function App() {
  return (
    <div className="w-full h-svh flex justify-between">
      <div className="w-full border flex items-center justify-center">
        <Counter />
      </div>
      <div className="w-full border">
        <Todo />
        <TodoList />
      </div>
    </div>
  );
}

export default App;
