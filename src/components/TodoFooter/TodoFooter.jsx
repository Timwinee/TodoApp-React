import "./TodoFooter.scss";

function TodoFooter(props) {
  const { todoList2, clearTodos, categoryType, setCategoryType } = props;

  const activeTodos = todoList2.filter((item) => {
    return !item.isChecked;
  });

  return (
    <footer>
      <button onClick={clearTodos} className="btnFooter">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="ionicon"
          viewBox="0 0 512 512"
        >
          <path
            d="M432 144l-28.67 275.74A32 32 0 01371.55 448H140.46a32 32 0 01-31.78-28.26L80 144"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="32"
          />
          <rect
            x="32"
            y="64"
            width="448"
            height="80"
            rx="16"
            ry="16"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="32"
          />
          <path
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="32"
            d="M312 240L200 352M312 352L200 240"
          />
        </svg>
      </button>
      <ul className="footerBtns">
        <li>
          <button
            className={`btnFooter ${categoryType === "all" ? "active" : ""}`}
            onClick={() => {
              setCategoryType("all");
            }}
          >
            All
          </button>
        </li>
        <li>
          <button
            className={`btnFooter ${categoryType === "active" ? "active" : ""}`}
            onClick={() => {
              setCategoryType("active");
            }}
          >
            Active
          </button>
        </li>
        <li>
          <button
            className={`btnFooter ${categoryType === "completed" ? "active" : ""}`}
            onClick={() => {
              setCategoryType("completed");
            }}
          >
            Completed
          </button>
        </li>
      </ul>
      <h4>{activeTodos.length} Todo stayed</h4>
    </footer>
  );
}

export default TodoFooter;
