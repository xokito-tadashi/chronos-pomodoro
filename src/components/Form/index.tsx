import { PlayCircleIcon, StopCircleIcon } from "lucide-react";
import { Button } from "../Button/Button";
import { Cycles } from "../Cycles";
import { Input } from "../Input/Input";
import { useRef } from "react";
import type { TaskModel } from "../../models/TaskModel";
import { useTaskContext } from "../../contexts/TaskContext/useTaskContext";
import { getNextCycle } from "../../utils/getNextCycle";
import { getNextCycleType } from "../../utils/getNextCycleType";
import { TaskActionTypes } from "../../contexts/TaskContext/taskActions";
import { Tips } from "../Tips";
import { toastifyAdapter } from "../../adapters/toastifyAdapter";

export function Form() {
    // const [taskName, setTaskName] = useState('') //acompanha a atualização do input em tempo real, sempre renderiza a tela
    const taskNameInput = useRef<HTMLInputElement>(null);
    const { state, dispatch } = useTaskContext();

    const nextCycle = getNextCycle(state.currentCycle);
    const nextCycleType = getNextCycleType(nextCycle);

    function handleCreateNewTask(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        if (taskNameInput.current === null) return;

        const taskName = taskNameInput.current.value.trim();

        if (!taskName) {
            toastifyAdapter.warn("Digite o nome da tarefa!");
            return;
        }

        const newTask: TaskModel = {
            id: Date.now().toString(),
            name: taskName,
            startDate: Date.now(),
            completeDate: null,
            interruptDate: null,
            duration: state.config[nextCycleType],
            type: nextCycleType,
        };

        dispatch({ type: TaskActionTypes.START_TASK, payload: newTask });

        toastifyAdapter.success('Tarefa iniciada!')
    }

    function handleInterruptTask() {
        dispatch({ type: TaskActionTypes.INTERRUPT_TASK });
        toastifyAdapter.dismiss()
        toastifyAdapter.error('Tarefa interrompida!')
    }

    return (
        <form onSubmit={handleCreateNewTask} action="" className="form">
            <div className="form-row">
                <Input
                    type="text"
                    id="tarefa"
                    labelText="Tarefa"
                    placeholder="Digite sua tarefa"
                    // value={taskName}
                    // onChange={(e) => setTaskName(e.target.value)}
                    ref={taskNameInput}
                    disabled={!!state.activeTask}
                />
            </div>

            <div className="form-row">
                <Tips />
            </div>

            {state.currentCycle > 0 && (
                <div className="form-row">
                    <Cycles />
                </div>
            )}

            <div className="form-row">
                {!state.activeTask ? (
                    <Button
                        aria-label="Iniciar nova tarefa"
                        title="Iniciar nova tarefa"
                        type="submit"
                        icon={<PlayCircleIcon />}
                        key="botao_submit"
                    />
                ) : (
                    <Button
                        aria-label="Interromper tarefa atual"
                        title="Interromper tarefa atual"
                        type="button"
                        color="red"
                        onClick={handleInterruptTask}
                        key="botao_button"
                        icon={<StopCircleIcon />}
                    />
                )}
            </div>
        </form>
    );
}
