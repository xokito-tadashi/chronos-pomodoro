import type { TaskModel } from "./TaskModel";

export type TaskStateModel = {
    tasks: TaskModel[];
    secondsRemaining: number;
    formattedSecondsRemaining: string;
    activeTask: TaskModel | null;
    currentCycle: number; // as bolinhas q vao de 1 a 8
    config: {
        work: number;
        short: number;
        long: number;
    };
};
