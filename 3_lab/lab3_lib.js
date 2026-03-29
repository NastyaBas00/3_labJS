function getCurrentDateInfo() {
    let date = new Date();

    let days = ["неділя","понеділок","вівторок","середа","четвер","п'ятниця","субота"];
    let months = ["січня","лютого","березня","квітня","травня","червня","липня","серпня","вересня","жовтня","листопада","грудня"];

    let h = String(date.getHours()).padStart(2, '0');
    let m = String(date.getMinutes()).padStart(2, '0');
    let s = String(date.getSeconds()).padStart(2, '0');

    return `
    Дата: ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()} року <br>
    День: ${days[date.getDay()]} <br>
    Час: ${h}:${m}:${s}
    `;
}

function getDayInfo(date) {
    let days = ["понеділок","вівторок","середа","четвер","п'ятниця","субота","неділя"];
    let d = date.getDay();
    if (d === 0) d = 7;

    return {
        dayNumber: d,
        dayName: days[d - 1]
    };
}

function getDateAgo(n) {
    let d = new Date();
    d.setDate(d.getDate() - n);
    return d;
}

function getLastDay(year, month) {
    return new Date(year, month, 0).getDate();
}

function getSecondsInfo() {
    let now = new Date();

    let start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let passed = Math.floor((now - start) / 1000);

    let end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    let left = Math.floor((end - now) / 1000);

    return { passed, left };
}

function formatSimple(date) {
    let d = String(date.getDate()).padStart(2, '0');
    let m = String(date.getMonth() + 1).padStart(2, '0');
    let y = date.getFullYear();

    return `${d}.${m}.${y}`;
}

function dateDiff(d1, d2) {
    return Math.floor(Math.abs(d1 - d2) / (1000 * 60 * 60 * 24));
}

function formatDate(date) {
    let now = new Date();
    let diff = (now - date) / 1000;

    if (diff < 1) return "тільки що";
    if (diff < 60) return Math.floor(diff) + " сек. назад";
    if (diff < 3600) return Math.floor(diff / 60) + " хв. назад";

    return formatSimple(date) + " " + date.getHours() + ":" + date.getMinutes();
}

function parseDate(str) {
    return new Date(str);
}

function formatLocale(date, lang) {
    return date.toLocaleString(lang, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
}