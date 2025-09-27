function updateClock() {
    const now = new Date();

    const sec = now.getSeconds() + now.getMilliseconds() / 1000;
    const min = now.getMinutes() + sec / 60;
    const hr = now.getHours() % 12 + min / 60;

    const secDeg = sec * 6;
    const minDeg = min * 6;
    const hrDeg = hr * 30;

    document.getElementById("sec").style.transform = `rotate(${secDeg}deg)`;
    document.getElementById("min").style.transform = `rotate(${minDeg}deg)`;
    document.getElementById("hour").style.transform = `rotate(${hrDeg}deg)`;

    requestAnimationFrame(updateClock);
}

updateClock();