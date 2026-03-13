import "./TodoList.scss";
import { clsx } from 'clsx';
import TodoListItem from "../TodoListItem/TodoListItems";

function TodoList(props) {
  const { todoList, checkTodo, deletTodo, type, restoreTodo, deleteArchive } = props;
  // console.log(todoList)

  const rednderTodoList = () => {
    return todoList.map((todoItem) => {
      const { id, label, isChecked } = todoItem;
      return (
        <TodoListItem
          deleteArchive={deleteArchive}
          type={type}
          id={id}
          key={todoItem.id}
          label={label}
          isChecked={isChecked}
          checkTodo={checkTodo}
          deletTodo={deletTodo}
          restoreTodo={restoreTodo}
        />
      );
    });
  };
  return <ul className={clsx("listContainer", {
    "archive": type==="archive"
  })}>{rednderTodoList()}</ul>;
}

export default TodoList;
