import React, { useEffect, useState } from "react";

const AddTodo = ({ handleAdd, EditVal }) => {
  const [input, setInput] = useState({
    Task: "",
    Description: "",
  });

  useEffect(() => {
    if (EditVal) {
      setInput({
        Task: EditVal.Task,
        Description: EditVal.Description,
      });
    } else {
      setInput({ Task: "", Description: "" });
    }
  }, [EditVal]);

  const handleChange = (field, e) => {
    setInput((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    handleAdd(input);

    setInput({
      Task: "",
      Description: "",
    });
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="inputForm">
        <input
          type="text"
          placeholder="Enter your Task"
          value={input.Task}
          onChange={(e) => handleChange("Task", e)}
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Enter your Description"
          value={input.Description}
          onChange={(e) => handleChange("Description", e)}
        />

        <br />
        <br />

        <button type="submit">submit</button>
      </form>
    </>
  );
};

export default AddTodo;
