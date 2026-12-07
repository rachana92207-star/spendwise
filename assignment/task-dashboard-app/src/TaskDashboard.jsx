import { useEffect, useState } from "react";

// Array-method examples using function declarations.
function sumNumbers(numbers) {
  return numbers.reduce(function (total, number) {
    return total + number;
  }, 0);
}

function hasPendingTask(tasks) {
  return tasks.some(function (task) {
    return !task.completed;
  });
}

function areAllTasksCompleted(tasks) {
  return tasks.every(function (task) {
    return task.completed;
  });
}

function includesValue(values, value) {
  return values.includes(value);
}

function TaskDashboard() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Learn array methods", completed: true },
    { id: 2, title: "Practice React useEffect", completed: false },
    { id: 3, title: "Build a task search", completed: false },
  ]);
  const [searchText, setSearchText] = useState("");
  const [filter, setFilter] = useState("all");

  const remainingCount = tasks.reduce(function (count, task) {
    return task.completed ? count : count + 1;
  }, 0);
  const arrayMethodResults = {
    reduce: sumNumbers([1, 2, 3]),
    some: hasPendingTask(tasks),
    every: areAllTasksCompleted(tasks),
    includes: includesValue(
      tasks.map(function (task) {
        return task.title;
      }),
      "Build a task search"
    ),
  };

  useEffect(function () {
    document.title =
      remainingCount === 0
        ? "All tasks completed"
        : `${remainingCount} task${remainingCount === 1 ? "" : "s"} remaining`;
  }, [remainingCount]);

  const visibleTasks = tasks.filter(function (task) {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchText.trim().toLowerCase());
    const matchesFilter =
      filter === "all" ||
      (filter === "pending" && !task.completed) ||
      (filter === "completed" && task.completed);

    return matchesSearch && matchesFilter;
  });

  function toggleTask(taskId) {
    setTasks(function (currentTasks) {
      return currentTasks.map(function (task) {
        return task.id === taskId
          ? { ...task, completed: !task.completed }
          : task;
      });
    });
  }

  return (
    <main>
      <h1>Task Dashboard</h1>
      <p aria-live="polite">
        {remainingCount} task{remainingCount === 1 ? "" : "s"} remaining
      </p>

      <section>
        <h2>Array method examples</h2>
        <ul>
          <li>reduce([1, 2, 3]) = {arrayMethodResults.reduce}</li>
          <li>some(task is pending) = {String(arrayMethodResults.some)}</li>
          <li>every(task is completed) = {String(arrayMethodResults.every)}</li>
          <li>includes("Build a task search") = {String(arrayMethodResults.includes)}</li>
        </ul>
      </section>

      <label>
        Search tasks
        <input
          type="search"
          value={searchText}
          onChange={function (event) {
            setSearchText(event.target.value);
          }}
          placeholder="Search by title"
        />
      </label>

      <label>
        Filter
        <select
          value={filter}
          onChange={function (event) {
            setFilter(event.target.value);
          }}
        >
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
      </label>

      {visibleTasks.length > 0 ? (
        <ul>
          {visibleTasks.map(function (task) {
            return (
              <li key={task.id}>
                <label>
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={function () {
                      toggleTask(task.id);
                    }}
                  />
                  <span>{task.title}</span>
                </label>
              </li>
            );
          })}
        </ul>
      ) : (
        <p>No tasks match your search and filter.</p>
      )}
    </main>
  );
}

export default TaskDashboard;
