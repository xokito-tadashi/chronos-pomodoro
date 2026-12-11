let timeoutId = null;

self.onmessage = function (e) {
    const state = e.data;

    // Toda mensagem nova cancela a contagem anterior
    clearTimeout(timeoutId);
    timeoutId = null;

    const activeTask = state?.activeTask;
    if (!activeTask) return; // sem task ativa: só para e fica esperando

    const totalSeconds = activeTask.duration * 60;
    const endDate = activeTask.startDate + totalSeconds * 1000;

    function tick() {
        const countDownSeconds = Math.max(
            0,
            Math.ceil((endDate - Date.now()) / 1000),
        );

        self.postMessage(countDownSeconds);

        if (countDownSeconds <= 0) {
            timeoutId = null;
            return;
        }

        timeoutId = setTimeout(tick, 1000);
    }

    tick();
};