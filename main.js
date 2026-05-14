let start = document.getElementById("startbtn");
let stop = document.getElementById("stopbtn");
let reset = document.getElementById("resetbtn");
let millisecond = document.getElementById("millisecond");
let second = document.getElementById("second");
let minute = document.getElementById("minute");
let hour = document.getElementById("hour");

let number = 0;
let snumber = 0;
let mnumber = 0;
let hnumber = 0;
let timerId = null;

start.addEventListener("click", () => {

    if (timerId !== null) return;

    timerId = setInterval(() => {
        number++;
        if (number > 9) {
            number = 0;
            snumber++;
        }
        if (snumber > 59) {
            snumber = 0;
            mnumber++;
        }
        if (mnumber > 59) {
            mnumber = 0;
            hnumber++;
        }
        millisecond.textContent = number;
        second.textContent = snumber;
        minute.textContent = mnumber;
        hour.textContent = hnumber;

    }, 100)
});

stop.addEventListener("click", () => {
    clearInterval(timerId);
    timerId = null;
})

reset.addEventListener("click", () => {
    clearInterval(timerId);
    timerId = null;
    number = 0;
    snumber = 0;
    mnumber = 0;
    hnumber = 0;

    millisecond.textContent = number;
    second.textContent = snumber;
    minute.textContent = mnumber;
    hour.textContent = hnumber;
})

