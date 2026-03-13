import "./TodoArchive.scss";
import TodoList from "../TodoList/TodoList";
import ArchiveEmpty from "../ArchiveEmpty/ArchiveEmpty";
import clsx from "clsx";

function TodoArchive(props) {
  const {
    openArchive,
    archiveTodos,
    restoreTodo,
    deleteArchive,
    closeArchive,
  } = props;
  const rednerArchive = () => {
    if (
      archiveTodos &&
      Array.isArray(archiveTodos) &&
      archiveTodos.length > 0
    ) {
      return (
        <TodoList
          todoList={archiveTodos}
          deleteArchive={deleteArchive}
          restoreTodo={restoreTodo}
          type="archive"
        />
      );
    }
    return <ArchiveEmpty />;
  };
  return (
    <div
      className={clsx("archive-sidebar", {
        "is-open": openArchive,
      })}
    >
      <div className="sidebar-header">
        <h4>Archive</h4>
        <button className="sidebar-close-btn" onClick={closeArchive}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="ionicon"
            viewBox="0 0 512 512"
          >
            <path
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="32"
              d="M368 368L144 144M368 144L144 368"
            />
          </svg>
        </button>
      </div>
      {rednerArchive()}
    </div>
  );
}

export default TodoArchive;
