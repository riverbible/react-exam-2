export type Todo = {
  id: number;
  isDone: boolean;
  content: string;
  count: number;
}

export type TodoUpdate = Partial<Omit<Todo, "id">>