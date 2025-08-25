import { useRecoilState, useRecoilValue } from "recoil";
import { tasksState } from "../States/TasksState";
import { userState } from "../States/UserState";
import { CreateTasks } from "./CreateTasks";

export const Tasks = () => {
    const userData = useRecoilValue(userState);
    const [taskData, setTaskData] = useRecoilState(tasksState);

    const deleteTask = (taskName) => {
        setTaskData(prevTasks => prevTasks.filter(task => task !== taskName));
    };

    return (
        <>
            {taskData.map(taskName => (
                <div key={taskName}>
                    <p>{taskName}</p>
                    <button onClick={() => deleteTask(taskName)}>Delete task</button>
                </div>
            ))}

            {userData.loggedIn && (
                <div>
                    <CreateTasks />
                    <p>Tasks</p>
                </div>
            )}
        </>
    );
};
