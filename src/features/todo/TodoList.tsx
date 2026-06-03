import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import type { RootState } from "@/store/store";
import { Trash2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { removeTodo, toggleTodo } from "./todoSlice";

export default function TodoList() {
  const dispatch = useDispatch();
  const todo = useSelector((state: RootState) => state.todo.todos);
  return (
    <div className="min-h-96 overflow-auto border max-w-md mx-auto mt-4 rounded-md">
      {todo.map((t) => (
        <div
          key={t.id}
          className="border p-2 rounded-md m-2 flex items-center justify-between"
        >
          <div className="flex items-center gap-x-4">
            <Checkbox
              id="form-checkbox"
              name={t.id}
              checked={t.completed}
              onCheckedChange={() => dispatch(toggleTodo(t.id))}
            />
            <p
              className={
                t.completed
                  ? "line-through text-muted-foreground"
                  : "text-foreground"
              }
            >
              {t.title}
            </p>
          </div>
          <Button
            size="icon"
            onClick={() => dispatch(removeTodo(t.id))}
            variant="outline"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ))}
    </div>
  );
}
