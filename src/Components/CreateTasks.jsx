import React, { useState } from "react";
import { useSetRecoilState } from "recoil";
import { tasksState } from "../States/TasksState";

export const CreateTasks = () => {
    const [taskName, setTaskName] = useState("");
    const setTasks = useSetRecoilState(tasksState);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!taskName.trim()) return;
        setTasks(oldTask => [...oldTask, taskName]);
        setTaskName("");
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Enter task"
                value={taskName}
                onChange={(e) => setTaskName(e.target.value)}
            />
            <button type="submit">Create task</button>
        </form>
    );
};
