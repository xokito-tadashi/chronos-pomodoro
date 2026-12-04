import "./styles/theme.css";
import "./styles/global.css";

import { Container } from "./components/Container";
import { Logo } from "./components/Logo/Logo";
import { Menu } from "./components/Menu/Menu";
import { Countdown } from "./components/Countdown/Countdown";
import { Input } from "./components/Input/Input";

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
                        <Input type="text" id="tarefa" labelText="Tarefa" placeholder="Digite sua tarefa" required/>
                    </div>

                    <div className="form-row">
                        <p>Lorem ipsum dolor sit amet.</p>
                    </div>

                    <div className="form-row">
                        <p>Ciclos</p>
                        <p>0000000</p>
                    </div>

                    <div className="form-row">
                        <button>Enviar</button>
                    </div>
                </form>
            </Container>
        </>
    );
}
