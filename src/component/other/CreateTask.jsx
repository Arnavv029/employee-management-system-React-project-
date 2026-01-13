import React, { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const CreateTask = () => {
  const [userData, setUserData] = useContext(AuthContext);

  const [taskTittle, setTaskTittle] = useState("");
  const [date, setDate] = useState("");
  const [assign, setAssign] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [categories, setCategories] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    // ✅ Create ONE task object
    const task = {
      taskTittle,
      date,
      assign,
      taskDescription,
      categories,
      active: false,
      newTask: true,
      failed: false,
      completed: false,
    };

    const updatedUsers = userData.map((user) => {
      if (user.firstName === assign) {
        return {
          ...user,
          tasks: [...user.tasks, task], 
          taskNumbers: {
            ...user.taskNumbers,
            newTasks: user.taskNumbers.newTasks + 1,
          },
        };
      }
      return user;
    });


    setUserData(updatedUsers);

    console.log(userData);
    

    setTaskTittle("");
    setDate("");
    setAssign("");
    setTaskDescription("");
    setCategories("");
  };

  return (
    <div className="p-5 bg-[#1c1c1c] mt-5 rounded">
      <form
        onSubmit={submitHandler}
        className="flex flex-wrap w-full items-start justify-between"
      >
        {/* LEFT SIDE */}
        <div className="w-1/2">
          <div>
            <h3 className="text-sm text-gray-300 mb-1">Task Title</h3>
            <input
              value={taskTittle}
              onChange={(e) => setTaskTittle(e.target.value)}
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border border-gray-400 mb-4"
              type="text"
              placeholder="Make a UI design"
            />
          </div>

          <div>
            <h3 className="text-sm text-gray-300 mb-1">Date</h3>
            <input
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border border-gray-400 mb-4"
              type="date"
            />
          </div>

          <div>
            <h3 className="text-sm text-gray-300 mb-1">Assign To</h3>
            <input
              value={assign}
              onChange={(e) => setAssign(e.target.value)}
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border border-gray-400 mb-4"
              type="text"
              placeholder="Employee name"
            />
          </div>

          <div>
            <h3 className="text-sm text-gray-300 mb-1">Category</h3>
            <input
              value={categories}
              onChange={(e) => setCategories(e.target.value)}
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border border-gray-400 mb-4"
              type="text"
              placeholder="design, dev, etc"
            />
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-2/5 flex flex-col">
          <h3 className="text-sm text-gray-300 mb-1">Description</h3>
          <textarea
            value={taskDescription}
            onChange={(e) => setTaskDescription(e.target.value)}
            className="w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border border-gray-400"
          ></textarea>

          <button className="bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full">
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;








 // Data.forEach((elem) => {
    //   if (elem.firstName == assign) {
    //     elem.tasks.push(newTask)
    //     elem.taskNumbers.newTasks = elem.taskNumbers.newTasks + 1;
    //   }
    // });