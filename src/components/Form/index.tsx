import { PlayCircleIcon } from "lucide-react";
import { Button } from "../Button/Button";
import { Cycles } from "../Cycles";
import { Input } from "../Input/Input";
import { useState } from "react";


export function Form() {

    const [taskName, setTaskName] = useState('')

    function handleCreateNewTask(event: React.SubmitEvent<HTMLFormElement>){
        event.preventDefault();
        console.log('deu certo');
        
    }
    
    return (
        <form onSubmit={handleCreateNewTask} action="" className="form">
            <div className="form-row">
                <Input
                    type="text"
                    id="tarefa"
                    labelText="Tarefa"
                    placeholder="Digite sua tarefa"
                    value={taskName}
                    onChange={(e) => setTaskName(e.target.value)}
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
