const inp = document.getElementById('input');
const out = document.getElementById('output');

// Скрипт №1
document.getElementById('long').onclick = () => {
    const kept = inp.value.split(/\s+/).filter(w => w.length <= 7);
    out.textContent = kept.join(' ') || '(пусто)';
};

// Скрипт №2 
document.getElementById('freq').onclick = () => {
    const counts = {};
    let best = '', bestN = 0;
    for (const ch of inp.value.toLowerCase()) {
        if (!/[а-яa-zё]/.test(ch)) continue;
        counts[ch] = (counts[ch] || 0) + 1;
        if (counts[ch] > bestN) { bestN = counts[ch]; best = ch; }
    }
    out.textContent = best ? `«${best}» — ${bestN} раз` : '(нет букв)';
};

// Скрипт №3
document.getElementById('digits').onclick = () => {
    out.textContent = inp.value.replace(/\d/g, '') || '(пусто)';
};