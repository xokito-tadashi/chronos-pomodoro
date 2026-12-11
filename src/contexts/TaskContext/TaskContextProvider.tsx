import React, { useEffect, useReducer, useRef } from "react";
import { initialTaskState } from "./initialTaskState";
import { TaskContext } from "./TaskContext";
import { taskReducer } from "./taskReducer";
import { TimerWorkerManager } from "../../workers/TimerWorkerManager";
import { TaskActionTypes } from "./taskActions";
import { loadBeep } from "../../utils/loadBepp";

type TaskContextProviderProps = {
    children: React.ReactNode;
};

export function TaskContextProvider({ children }: TaskContextProviderProps) {
    const [state, dispatch] = useReducer(taskReducer, initialTaskState);
    const worker = TimerWorkerManager.getInstance();
    const playBeepRef = useRef<ReturnType<typeof loadBeep> | null>(null);

    useEffect(() => {
        worker.onmessage((e) => {
            const secondsRemaining = e.data;

            dispatch({
                type: TaskActionTypes.COUNT_DOWN,
                payload: { secondsRemaining },
            });

            if (secondsRemaining <= 0) {
                if (playBeepRef.current) {
                    playBeepRef.current();
                    playBeepRef.current = null;
                }
                // COMPLETE_TASK deixa activeTask = null,
                // e o useEffect abaixo chama o terminate()
                dispatch({ type: TaskActionTypes.COMPLETE_TASK });
            }
        });
    }, [worker]);

    useEffect(() => {
        if (!state.activeTask) {
            worker.terminate(); // encerra e já deixa o próximo worker carregando
            return;
        }
        worker.postMessage(state);
    }, [worker, state]);
    useEffect(() => {
        if (state.activeTask && playBeepRef.current === null) {
            playBeepRef.current = loadBeep();
        } else {
            playBeepRef.current = null;
        }
    }, [state.activeTask]);

    return (
        <TaskContext.Provider value={{ state, dispatch }}>
            {children}
        </TaskContext.Provider>
    );
}
