import styles from './Input.module.css'

type InputProps = {
    id: string;
    labelText?: string;
} & React.ComponentProps<"input">;

export function Input({ id, type, labelText, ...rest }: InputProps) {
    return (
        <>
            {labelText && <label htmlFor={id}>{labelText}</label>}
            <input className={styles.input} type={type} id={id} {...rest}/>
        </>
    );
}
