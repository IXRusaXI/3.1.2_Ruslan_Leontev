import { withLoading } from './withLoadingHOC';
import { ToDo } from './App';

type Props = {
  todos: ToDo[];
};

function TodoList({ todos }: Props) {

  return (
    <ol>
      {todos.map((todo) => (
        <li key={todo.id}>{todo.title}</li>
      ))}
    </ol>
  );
};

export const TodoListWithLoading = withLoading(TodoList);