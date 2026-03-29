function show1() {
    document.getElementById("r1").innerHTML = getCurrentDateInfo();
}

function show2() {
    let res = getDayInfo(new Date());
    document.getElementById("r2").innerHTML =
        `Номер: ${res.dayNumber}<br>Назва: ${res.dayName}`;
}

function show3() {
    let n = document.getElementById("daysAgo").value;
    document.getElementById("r3").innerHTML = getDateAgo(n);
}

function show4() {
    let y = document.getElementById("year").value;
    let m = document.getElementById("month").value;
    document.getElementById("r4").innerHTML = getLastDay(y, m);
}

function show5() {
    let res = getSecondsInfo();
    document.getElementById("r5").innerHTML =
        `Пройшло: ${res.passed} сек<br>Залишилось: ${res.left} сек`;
}

function show6() {
    document.getElementById("r6").innerHTML = formatSimple(new Date());
}

function show7() {
    let d1 = new Date(document.getElementById("d1").value);
    let d2 = new Date(document.getElementById("d2").value);
    document.getElementById("r7").innerHTML = dateDiff(d1, d2) + " днів";
}

function show8() {
    let d = new Date();
    d.setMinutes(d.getMinutes() - 5);
    document.getElementById("r8").innerHTML = formatDate(d);
}

function show9() {
    let str = document.getElementById("dateStr").value;
    document.getElementById("r9").innerHTML = parseDate(str);
}

function show10() {
    let lang = document.getElementById("lang").value;
    document.getElementById("r10").innerHTML = formatLocale(new Date(), lang);
}