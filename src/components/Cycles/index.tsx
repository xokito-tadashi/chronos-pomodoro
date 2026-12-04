import styles from './styles.module.css'

export function Cycles(){
    return (
        <div className={styles.cycles}>
            <span>Ciclos:</span>
            <div className={styles['cycle-dots']}>
                <span className={`${styles['cycle-dot']} ${styles.work}`}></span>
                <span className={`${styles['cycle-dot']} ${styles.short}`}></span>
                <span className={`${styles['cycle-dot']} ${styles.work}`}></span>
                <span className={`${styles['cycle-dot']} ${styles.short}`}></span>
                <span className={`${styles['cycle-dot']} ${styles.work}`}></span>
                <span className={`${styles['cycle-dot']} ${styles.short}`}></span>
                <span className={`${styles['cycle-dot']} ${styles.work}`}></span>
                <span className={`${styles['cycle-dot']} ${styles.long}`}></span>
            </div>
        </div>
    )
}