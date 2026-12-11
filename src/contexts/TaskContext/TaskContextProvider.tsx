import React, { useEffect, useReducer } from "react";
import { initialTaskState } from "./initialTaskState";
import { TaskContext } from "./TaskContext";
import { taskReducer } from "./taskReducer";
import { TimerWorkerManager } from "../../workers/TimerWorkerManager";
import { TaskActionTypes } from "./taskActions";

type TaskContextProviderProps = {
    children: React.ReactNode;
};

export function TaskContextProvider({ children }: TaskContextProviderProps) {
    const [state, dispatch] = useReducer(taskReducer, initialTaskState);
    const worker = TimerWorkerManager.getInstance();

    useEffect(() => {
        worker.onmessage((e) => {
            const secondsRemaining = e.data;

            dispatch({
                type: TaskActionTypes.COUNT_DOWN,
                payload: { secondsRemaining },
            });

            if (secondsRemaining <= 0) {
                // COMPLETE_TASK deixa activeTask = null,
                // e o useEffect abaixo chama o terminate()
                dispatch({ type: TaskActionTypes.COMPLETE_TASK });
            }
        });
    }, [worker]);

    useEffect(() => {
        if (!state.activeTask) {
            console.log(state);

            worker.terminate(); // encerra e já deixa o próximo worker carregando
            return;
        }
        worker.postMessage(state);
    }, [worker, state]);

    return (
        <TaskContext.Provider value={{ state, dispatch }}>
            {children}
        </TaskContext.Provider>
    );
}
