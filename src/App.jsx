import { v4 as uuidv4 } from "uuid";
import { useState } from "react";

import TodoHeader from "./components/TodoHeader/TodoHeader";
import TodoList from "./components/TodoList/TodoList";
import TodoFooter from "./components/TodoFooter/TodoFooter";
import "./App.scss";
import TodoArchive from "./components/TodoArchive/TodoArchive";

function App() {
  const [todoList, setTodoList] = useState([
    {
      id: uuidv4(),
      label: "learn react",
      isChecked: false,
    },
    {
      id: uuidv4(),
      label: "learn vite",
      isChecked: false,
    },
  ]);

  const [categoryType, setCategoryType] = useState("all");
  const [archiveTodos, setArchivetodos] = useState([]);
  const [openArchive, setOpenArchive] = useState(false);
  // const [filteredTodo, setFilteredTodos] = useState([]);

  const checkTodo = (id) => {
    setTodoList((prevState) => {
      return prevState.map((item) => {
        if (item.id === id) {
          return { ...item, isChecked: !item.isChecked };
        }
        return item;
      });
    });
  };

  const deletTodo = (id) => {
    const deletedItem = todoList.find((item) => item.id === id);
    console.log(deletedItem);
    setArchivetodos((prevState) => {
      // console.log(prevState)
      return [deletedItem, ...prevState];
    });
    setTodoList((prev) => {
      return prev.filter((item) => item.id !== id);
    });
  };

  const clearTodos = () => {
    setArchivetodos(() => {
      return todoList.filter((item) => item.isChecked);
    });
    setTodoList((prev) => {
      return prev.filter((item) => !item.isChecked);
    });
  };

  const filteredTodos = (filterType) => {
    switch (filterType) {
      case "active":
        return todoList.filter((item) => !item.isChecked);
      case "completed":
        return todoList.filter((item) => item.isChecked);
      default:
        return todoList;
    }
  };

  const deleteArchive = (id) => {
    setArchivetodos((prevState) => {
      return prevState.filter((item) => item.id !== id);
    });
  };

  const restoreTodo = (id) => {
    const todo = archiveTodos.find((item) => item.id === id);

    setTodoList((prev) => {
      return [todo, ...prev];
    });

    setArchivetodos((prev) => {
      return prev.filter((item) => item.id !== id);
    });
  };

  const openArchiveFunc = () => {
    return setOpenArchive(true);
  };
  const closeArchive = () => {
    return setOpenArchive(false);
  };

  return (
    <>
      <TodoHeader
        setTodoList={setTodoList}
        // activeTodos={activeTodos}
      />
      <TodoList
        todoList={filteredTodos(categoryType)}
        // todoList={todoList}
        checkTodo={checkTodo}
        deletTodo={deletTodo}
        // deleteArchive={deleteArchive}
      />
      <TodoFooter
        todoList2={todoList}
        clearTodos={clearTodos}
        categoryType={categoryType}
        setCategoryType={setCategoryType}
      />
      <TodoArchive
      openArchive={openArchive}
        archiveTodos={archiveTodos}
        deleteArchive={deleteArchive}
        restoreTodo={restoreTodo}
        closeArchive={closeArchive}
      />

      <button className="archive-btn" onClick={openArchiveFunc}>
        {archiveTodos.length > 0 && (
          <div className="notifArchive">{archiveTodos.length}</div>
        )}
        <div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="ionicon"
            viewBox="0 0 512 512"
          >
            <path
              d="M80 152v256a40.12 40.12 0 0040 40h272a40.12 40.12 0 0040-40V152"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="32"
            />
            <rect
              x="48"
              y="64"
              width="416"
              height="80"
              rx="28"
              ry="28"
              fill="none"
              stroke="currentColor"
              strokeLinejoin="round"
              strokeWidth="32"
            />
            <path
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="32"
              d="M320 304l-64 64-64-64M256 345.89V224"
            />
          </svg>
        </div>
      </button>
    </>
  );
}

export default App;
