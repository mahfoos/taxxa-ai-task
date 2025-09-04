import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { Todo, AppState } from 'shared-components';

interface TodoStore extends AppState {
  addTodo: (text: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setUser: (user: any) => void;
}

export const useTodoStore = create<TodoStore>()(
  devtools(
    persist(
      (set, get) => ({
        todos: [],
        user: null,
        loading: false,
        error: null,

        addTodo: (text: string) => {
          set({ loading: true });
          
          setTimeout(() => {
            const newTodo: Todo = {
              id: Date.now().toString(),
              text,
              completed: false,
              createdAt: new Date(),
            };
            
            set((state) => ({
              todos: [...state.todos, newTodo],
              loading: false,
            }));
          }, 500);
        },

        toggleTodo: (id: string) =>
          set((state) => ({
            todos: state.todos.map((todo) =>
              todo.id === id ? { ...todo, completed: !todo.completed } : todo
            ),
          })),

        deleteTodo: (id: string) =>
          set((state) => ({
            todos: state.todos.filter((todo) => todo.id !== id),
          })),

        setLoading: (loading: boolean) => set({ loading }),
        setError: (error: string | null) => set({ error }),
        setUser: (user: any) => set({ user }),
      }),
      {
        name: 'todo-storage',
        partialize: (state) => ({ todos: state.todos }),
      }
    ),
    {
      name: 'todo-store',
    }
  )
);