import React, { useState } from "react";
import ListTodo from "./components/ListTodo";
import AddTodo from "./components/AddTodo";

const App = () => {
  const initialTodo = [
    {
      id: 1,
      Task: "reading",
      Description: "this book done by alice",
    },
    {
      id: 2,
      Task: "playing",
      Description: "i am playing gta vi",
    },
  ];

  const [todos, setTodos] = useState(initialTodo);
  const [EditVal, setEditVal] = useState(null);

  const handleAdd = (input) => {
    if (!input.Task || !input.Description) {
      alert("Task data are required");
      return;
    }

    if (EditVal) {
      setTodos((todos) =>
        todos.map((t) =>
          t.id === EditVal.id
            ? {
                ...t,
                Task: input.Task,
                Description: input.Description,
              }
            : t,
        ),
      );

      setEditVal(null);
      alert("Task updated successfully");
    } else {
      const newTodo = {
        id: new Date().getTime(),
        Task: input.Task,
        Description: input.Description,
      };

      setTodos((pre) => [...pre, newTodo]);

      alert("Task added successfully");
    }
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const handleEdit = (id) => {
    const todo = todos.find((t) => t.id === id);
    setEditVal(todo);
  };

  const handleCheck = (id) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              completed: !t.completed,
            }
          : t,
      ),
    );
  };

  return (
    <>
      <br />
      <br />

      <AddTodo handleAdd={handleAdd} />
      <br />
      <br />

      <ListTodo
        todos={todos}
        handleDelete={handleDelete}
        handleEdit={handleEdit}
        handleCheck={handleCheck}
      />
    </>
  );
};

export default App;
