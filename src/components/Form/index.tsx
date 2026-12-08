import { PlayCircleIcon } from "lucide-react";
import { Button } from "../Button/Button";
import { Cycles } from "../Cycles";
import { Input } from "../Input/Input";


export function Form() {
    return (
        <form action="" className="form">
            <div className="form-row">
                <Input
                    type="text"
                    id="tarefa"
                    labelText="Tarefa"
                    placeholder="Digite sua tarefa"
                />
            </div>

            <div className="form-row">
                <p>O próximo intervalo é de 25min</p>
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
