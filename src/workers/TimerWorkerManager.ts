import type { TaskStateModel } from "../models/TaskStateModel";

let instance: TimerWorkerManager | null = null;

export class TimerWorkerManager {
    private worker: Worker;
    private callback: ((e: MessageEvent) => void) | null = null;

    private constructor() {
        this.worker = this.createWorker();
    }

    private createWorker() {
        return new Worker(new URL("./timerWorker.js", import.meta.url));
    }

    static getInstance() {
        if (!instance) {
            instance = new TimerWorkerManager();
        }
        return instance;
    }

    postMessage(msg: TaskStateModel) {
        this.worker.postMessage(msg);
    }

    onmessage(callback: (e: MessageEvent) => void) {
        this.callback = callback; // guarda para religar no próximo worker
        this.worker.onmessage = callback;
    }

    terminate() {
        // Encerra o worker atual (para a contagem)...
        this.worker.terminate();

        // ...e já cria o próximo, que carrega em segundo plano
        // e fica pronto antes da próxima task começar
        this.worker = this.createWorker();
        if (this.callback) {
            this.worker.onmessage = this.callback;
        }
    }
}
