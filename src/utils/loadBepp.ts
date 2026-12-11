import beep from '../assets/audios/gravitational_beep.mp3'

export function loadBeep(){
    const audio = new Audio(beep)

    // return audio.play()
    audio.load();

    return () => {
        audio.currentTime = 0
    audio.play().catch(error => console.log('Erro ao tocar o áudio:', error));

    }
}