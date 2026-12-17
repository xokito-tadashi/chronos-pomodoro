import "./styles/theme.css";
import "./styles/global.css";

import { Home } from "./pages/Home";
import { TaskContextProvider } from "./contexts/TaskContext/TaskContextProvider";
import { ToastifyContainer } from "./components/ToastifyContainer";

export function App() {
    return (
        <>
            <TaskContextProvider>
                <ToastifyContainer>
                    <Home />
                </ToastifyContainer>
            </TaskContextProvider>
        </>
    );
}
