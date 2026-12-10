import { useTaskContext } from "../../contexts/TaskContext/useTaskContext";
import { getNextCycle } from "../../utils/getNextCycle";
import { getNextCycleType } from "../../utils/getNextCycleType";

export function Tips() {
    const { state } = useTaskContext();

    const nextCycle = getNextCycle(state.currentCycle);
    const nextCycleType = getNextCycleType(nextCycle);

    const tipsActiveTask = {
        work: (
            <span>
                Foque <b>{state.config.work}min</b>
            </span>
        ),
        short: (
            <span>
                Descanse por <b>{state.config.short}min</b>
            </span>
        ),
        long: (
            <span>
                <b>Descanso longo</b>
            </span>
        ),
    };

    const tipsNoActiveTask = {
        work: (
            <span>
                Próximo ciclo é de <b>{state.config.work}min</b>
            </span>
        ),
        short: (
            <span>
                Próximo descanso é de <b>{state.config.short}min</b>
            </span>
        ),
        long: (
            <span>
                Próximo descanso é de <b>{state.config.long}min</b>
            </span>
        ),
    };

    return (
        <>
            {state.activeTask && tipsActiveTask[state.activeTask.type]}
            {!state.activeTask && tipsNoActiveTask[nextCycleType]}
        </>
    );
}
