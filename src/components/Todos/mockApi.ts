export interface Todo {
  id: number;
  text: string;
}

export const fetchTodos = (): Promise<Todo[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, text: "Learn React" },
        { id: 2, text: "Understand Lifecycle Methods" },
        { id: 3, text: "Master TypeScript" },
      ]);
    }, 1000);
  });
};
