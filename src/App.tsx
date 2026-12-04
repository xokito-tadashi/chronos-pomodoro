import "./styles/theme.css";
import "./styles/global.css";

import { Container } from "./components/Container";
import { Logo } from "./components/Logo/Logo";
import { Menu } from "./components/Menu/Menu";
import { Countdown } from "./components/Countdown/Countdown";
import { Input } from "./components/Input/Input";
import { Cycles } from "./components/Cycles";
import { Button } from "./components/Button/Button";
import { PlayCircleIcon, StopCircleIcon } from "lucide-react";

export function App() {
    return (
        <>
            <Container>
                <Logo />
            </Container>

            <Container>
                <Menu />
            </Container>

            <Container>
                <Countdown />
            </Container>

            <Container>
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
                        <p>Lorem ipsum dolor sit amet.</p>
                    </div>

                    <div className="form-row">
                        <Cycles />
                    </div>

                    <div className="form-row">
                        <Button icon={<PlayCircleIcon />} />
                        <Button icon={<StopCircleIcon />} color="red"/>
                    </div>
                </form>
            </Container>
        </>
    );
}
