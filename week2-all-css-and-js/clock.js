function pad(num) {
    return String(num).padStart(2, '0');
}

function updateClockAndCountdown() {
    const now = new Date();

    // 1. Live Digital Clock (HH:MM:SS)
    const hours = pad(now.getHours());
    const minutes = pad(now.getMinutes());
    const seconds = pad(now.getSeconds());
    document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds}`;

    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('date').textContent = now.toLocaleDateString('en-IN', options);

    // 2. Countdown to Next New Year
    const nextYear = now.getFullYear() + 1;
    const targetDate = new Date(`January 1, ${nextYear} 00:00:00`);
    const diff = targetDate - now;

    document.getElementById('countdownTitle').textContent = `Countdown to New Year ${nextYear}`;

    if (diff <= 0) {
        document.getElementById('countdownMessage').textContent = `Happy New Year ${nextYear}!`;
        return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    document.getElementById('days').textContent = pad(d);
    document.getElementById('hours').textContent = pad(h);
    document.getElementById('minutes').textContent = pad(m);
    document.getElementById('seconds').textContent = pad(s);
}

updateClockAndCountdown();
setInterval(updateClockAndCountdown, 1000);
