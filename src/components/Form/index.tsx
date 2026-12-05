import { PlayCircleIcon } from "lucide-react";
import { Button } from "../Button/Button";
import { Cycles } from "../Cycles";
import { Input } from "../Input/Input";
import { useTaskContext } from "../../contexts/TaskContext";

export function Form() {
    const { state, setState } = useTaskContext();
    function clique() {
        setState((prevState) => {
            return {
                ...prevState,
                formattedSecondsRemaining: "34:00",
                secondsRemaining:44
            };
        });
    }
    return (
        <form action="" className="form">
            <button type="button" onClick={clique}>
                Clicar
            </button>
            <div className="form-row">
                <Input
                    type="text"
                    id="tarefa"
                    labelText="Tarefa"
                    placeholder="Digite sua tarefa"
                />
            </div>

            <div className="form-row">
                <p>O próximo intervalo é de {state.secondsRemaining}min</p>
            </div>

            <div className="form-row">
                <Cycles />
            </div>

            <div className="form-row">
                <Button icon={<PlayCircleIcon />} />
            </div>
        </form>
    );
}
