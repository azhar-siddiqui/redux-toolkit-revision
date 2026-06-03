import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import * as z from "zod";
import { addTodo } from "./todoSlice";

const formSchema = z.object({
  title: z
    .string()
    .trim()
    .min(5, "title must be at least 5 characters.")
    .max(32, "title must be at most 32 characters."),
});

export default function Todo() {
  const dispatch = useDispatch();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
    },
  });

  function onSubmit(data: z.infer<typeof formSchema>) {
    dispatch(addTodo(data.title));
    form.reset();
  }

  return (
    <form
      id="form-rhf-demo"
      onSubmit={form.handleSubmit(onSubmit)}
      className="max-w-md mx-auto space-y-4 mt-8 border p-4 rounded-md"
    >
      <FieldGroup>
        <Controller
          name="title"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="form-title">Title</FieldLabel>
              <Input
                {...field}
                id="form-title"
                aria-invalid={fieldState.invalid}
                placeholder="Title"
                autoComplete="off"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>
      <Button type="button" variant="outline" onClick={() => form.reset()}>
        Reset
      </Button>
      <Button type="submit" form="form-rhf-demo">
        Submit
      </Button>
    </form>
  );
}
