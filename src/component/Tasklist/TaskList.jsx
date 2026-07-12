import React from "react";
import AcceptTask from "./AcceptTask";
import NewTask from "./NewTask";
import CompleteTask from "./CompleteTask";
import FailedTaxk from "./FailedTaxk";

export const TaskList = ({ data }) => {

  console.log("TaskList data:", data);

  if (!data || !data.tasks) {
    console.log("Data or tasks is missing:", data);
    return <div className="text-white">Loading...</div>;
  }

  return (
    <div
      id="tasklist"
      className="max-h-[50vh] overflow-x-auto overflow-y-hidden flex items-center justify-start gap-5 flex-nowrap w-full py-1 mt-5"
    >
      {data.tasks.map((elem, idx) => {
        if (elem.active) return <AcceptTask key={idx} data={elem} />;
        if (elem.newTask) return <NewTask key={idx} data={elem} />;
        if (elem.completed) return <CompleteTask key={idx} data={elem} />;
        if (elem.failed) return <FailedTaxk key={idx} data={elem} />;

        return null;
      })}
    </div>
  );
};

export default TaskList;

