import { HistoryIcon, HouseIcon, MoonIcon, SettingsIcon, SunIcon } from "lucide-react";
import styles from "./Menu.module.css";
import { useEffect, useState } from "react";

type AvailableThemes = "dark" | "light";

export function Menu() {
    const [theme, setTheme] = useState<AvailableThemes>(() => {
        const storageTheme =
            (localStorage.getItem("theme") as AvailableThemes) || "dark";
        return storageTheme;
    });

    const nextThemeIcon = {
        dark: <SunIcon />,
        light: <MoonIcon />
    };

    function handleThemeChange(
        event: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
    ) {
        event.preventDefault(); //ignora o href e nao vai pra nenhuma página

        setTheme((prevTheme) => {
            const nextTheme = prevTheme === "dark" ? "light" : "dark";
            return nextTheme;
        });
    }

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    return (
        <nav className={styles.menu}>
            <a
                className={styles["menu-link"]}
                href="#"
                aria-label="Ir para Home"
                title="Ir para Home"
            >
                <HouseIcon />
            </a>
            <a
                className={styles["menu-link"]}
                href="#"
                aria-label="Ver Histórico"
                title="Ver Histórico"
            >
                <HistoryIcon />
            </a>
            <a
                className={styles["menu-link"]}
                href="#"
                aria-label="Ir para Configurações"
                title="Ir para Configurações"
            >
                <SettingsIcon />
            </a>
            <a
                className={styles["menu-link"]}
                href="#"
                aria-label="Mudar Tema"
                title="Mudar Tema"
                onClick={handleThemeChange}
            >
                {nextThemeIcon[theme]}
            </a>
        </nav>
    );
}
