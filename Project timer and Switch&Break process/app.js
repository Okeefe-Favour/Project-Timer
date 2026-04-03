"use strict";
// tap buttons
const tapBtn1 = document.querySelector(".tap-1");
const tapBtn2 = document.querySelector(".tap-2");
const tapBtn3 = document.querySelector(".tap-3");
console.log(tapBtn1, tapBtn2, tapBtn3);

//screens
const timerScreen = document.querySelector(".timer-screen");
const stopwatchScreen = document.querySelector(".stopwatch-screen");
const countdownScreen = document.querySelector(".countdown-screen");
console.log(timerScreen, stopwatchScreen, countdownScreen);

//time selection
const yearCont = document.querySelector(".year");
const dateCont = document.querySelector(".date");
const dayCont = document.querySelector(".day");
const monthCont = document.querySelector(".month");
const minutesCont = document.querySelector(".minutes");
const secondCont = document.querySelector(".seconds");
const hoursCont = document.querySelector(".hour");

console.log(
  yearCont,
  dateCont,
  dayCont,
  monthCont,
  minutesCont,
  hoursCont,
  secondCont,
);
// switch active tabs

function switchActive(e) {
  console.log(e);
  console.log("a tab was clicked");
  const textCont = e.target.textContent;
  console.log(textCont.toLowerCase());

  if (textCont.toLowerCase() === "timer") {
    tapBtn1.classList.add("active");
    tapBtn2.classList.remove("active");
    tapBtn3.classList.remove("active");
    timerScreen.classList.add("active");
    stopwatchScreen.classList.remove("active");
    countdownScreen.classList.remove("active");
  } else if (textCont.toLowerCase() === "stopwatch") {
    tapBtn1.classList.remove("active");
    tapBtn2.classList.add("active");
    tapBtn3.classList.remove("active");
    stopwatchScreen.classList.add("active");
    timerScreen.classList.remove("active");
    countdownScreen.classList.remove("active");
  } else if (textCont.toLowerCase() === "countdown") {
    tapBtn1.classList.remove("active");
    tapBtn2.classList.remove("active");
    tapBtn3.classList.add("active");
    countdownScreen.classList.add("active");
    timerScreen.classList.remove("active");
    stopwatchScreen.classList.remove("active");
  }
}

tapBtn1.addEventListener("click", switchActive);
tapBtn2.addEventListener("click", switchActive);
tapBtn3.addEventListener("click", switchActive);

function updateTime() {
  const today = new Date();

  const year = today.getFullYear();
  let month = today.getMonth();
  const date = today.getDate();
  let day = today.getDay();
  const hour = today.getHours();
  const minutes = today.getMinutes();
  const seconds = today.getSeconds();

  switch (day) {
    case 0:
      day = "Sun";
      break;
    case 1:
      day = "Mon";
      break;
    case 2:
      day = "Tue";
      break;
    case 3:
      day = "Wed";
      break;
    case 4:
      day = "Thurs";
      break;
    case 5:
      day = "Fri";
      break;
    case 6:
      day = "Sat";
      break;

    default:
      day = "Sun";
  }

  switch (month) {
    case 0:
      month = "Jan";
      break;
    case 1:
      month = "Feb";
      break;
    case 2:
      month = "Mar";
      break;
    case 3:
      month = "Apr";
      break;
    case 4:
      month = "May";
      break;
    case 5:
      month = "Jun";
      break;
    case 6:
      month = "Jul";
      break;
    case 7:
      month = "Aug";
      break;
    case 8:
      month = "Sept";
      break;
    case 9:
      month = "Oct";
      break;
    case 10:
      month = "Nov";
      break;
    case 6:
      month = "Dec";
      break;

    default:
      month = "Jan";
  }
  yearCont.textContent = year;
  monthCont.textContent = month;
  dateCont.textContent = date.toString().padStart(2, 0);
  dayCont.textContent = day;
  hoursCont.textContent = hour.toString().padStart(2, 0);
  minutesCont.textContent = minutes.toString().padStart(2, 0);
  secondCont.textContent = seconds.toString().padStart(2, 0);
}
updateTime();

setInterval(updateTime, 1000);

const stophour = document.querySelector(".stophour");
const stopminutes = document.querySelector(".stopminutes");
const stopseconds = document.querySelector(".stopseconds");
const stopmilseconds = document.querySelector(".stopmilseconds");
const addBtn30 = document.getElementById("add30Secs");
const addBtn60 = document.getElementById("add60Secs");
const playPause = document.getElementById("playPause");
const reset = document.getElementById("reset");
console.log(
  stophour,
  stopminutes,
  stopseconds,
  addBtn30,
  addBtn60,
  playPause,
  reset,
);
let Seconds = 0;
let time = null;

function Startstopwatch() {
  Seconds++;
  let mins = Math.floor(Seconds / 3600);
  let secs = Math.floor((Seconds % 3600) / 60);
  let mil = Seconds % 60;
  stophour.textContent = mins.toString().padStart(2, 0);
  stopminutes.textContent = secs.toString().padStart(2, 0);
  stopseconds.textContent = mil.toString().padStart(2, 0);
}
playPause.addEventListener("click", function () {
  if (!time) time = setInterval(Startstopwatch, 10);
});

function resetPause() {
  clearInterval(time);
  Seconds = 0;
  stophour.textContent = "00";
  stopminutes.textContent = "00";
  stopseconds.textContent = "00";
  roundCircle.classList.add("active");
}
reset.addEventListener("click", resetPause);

function addBtn30s() {
  Seconds += 1800;
  console.log(Seconds);
}
addBtn30.addEventListener("click", addBtn30s);

function addBtn60s() {
  Seconds += 3600;
  console.log(Seconds);
}

addBtn60.addEventListener("click", addBtn60s);

// countdown

const countdownDisplay = document.getElementById("countdown-display");
const add30secsBtn = document.getElementById("add30Secsi");
const add60secsBtn = document.getElementById("add60Secsi");
const add3600secsBtn = document.getElementById("add3600Secsi");
console.log(countdownDisplay, add30secsBtn, add3600secsBtn, add3600secsBtn);
const countdownPlay = document.getElementById("countdownplayPause");
const countdownReset = document.getElementById("countdownreset");
const SubBtn = document.getElementById("start");
console.log(SubBtn);
console.log(countdownPlay, countdownReset);
const forms = document.getElementById("inputs-inputs");
const hourInput = document.getElementById("hour");
const minutesInput = document.getElementById("minutes");
const secInput = document.getElementById("seconds");
console.log(forms, hourInput, minutesInput, secInput);
const roundCircle = document.getElementById('round-1')
console.log(roundCircle);

let totalSec = 0;
let isRun = false;
let countdownInterval = null;

function countdownScreenDisplay() {
  console.log("display", totalSec);

  const hour = totalSec / 3600;
  const min = (totalSec % 3600) / 60;
  const sec = totalSec % 60;

  countdownDisplay.textContent =
    Math.floor(hour).toString().padStart(2, 0) +
    " : " +
    Math.floor(min).toString().padStart(2, 0) +
    " : " +
    Math.floor(sec).toString().padStart(2, 0);
}
countdownScreenDisplay();

function add30Sec() {
  console.log("30 secbtnclicked");
  totalSec += 30;
  countdownScreenDisplay();
}

add30secsBtn.addEventListener("click", add30Sec);

function add60Sec() {
  totalSec += 60;
  countdownScreenDisplay();
}

add60secsBtn.addEventListener("click", add60Sec);

function add3600Sec() {
  totalSec += 3600;
  countdownScreenDisplay();
}

add3600secsBtn.addEventListener("click", add3600Sec);

function subtractTime() {
  if (totalSec === 0) {
    roundCircle.classList.add("active");
    return;
  } else {
    totalSec--;
    countdownScreenDisplay();
    roundCircle.classList.remove("active");
  }
}
function countdownPlays() {
  if (isRun === false) {
    countdownInterval = setInterval(subtractTime, 1000);
    isRun = true;
    countdownPlay.textContent = "⏸";
  } else {
    clearInterval(countdownInterval);
    isRun = false;
    countdownPlay.textContent = "▶️";
  }
}
countdownPlay.addEventListener("click", countdownPlays);

function resetCountDown() {
  totalSec = 0;
  countdownScreenDisplay();
  clearInterval(countdownInterval);
  isRun = false;
}
countdownReset.addEventListener("click", resetCountDown);

function handleSubmit(e) {
  console.log(e);
  e.preventDefault();

  const userHour = parseInt(hourInput.value);
  const userMin = parseInt(minutesInput.value);
  const userSec = parseInt(secInput.value);

  const hour = userHour * 3600;
  const min = userMin * 60;
  const sec = userSec;

  totalSec = hour + min + sec;
  countdownScreenDisplay();
}

forms.addEventListener("submit", handleSubmit);

//setTimeout

/*function alertHello() {
  alert("Hello User");
}

// setTimeout(alertHello, 5000);

//setInterval

// setInterval(alertHello, 5000);

const acc = 1234;
console.log(acc);
// console.log(acc.toString().padEnd(10, '*'));

// function addActiveToOne() {
//   console.log('Timer clicked');
//   tab1Btn.classList.add('active');
//   tab2Btn.classList.remove('active');
//   tab3Btn.classList.remove('active');
// }

// tab1Btn.addEventListener('click', addActiveToOne);

// function addActiveToTwo() {
//   console.log('Stopwatch clicked');
//   tab2Btn.classList.add('active');
//   tab1Btn.classList.remove('active');
//   tab3Btn.classList.remove('active');
// }

// tab2Btn.addEventListener('click', addActiveToTwo);

// function addActiveToThree() {
//   console.log('Countdown clicked');
//   tab3Btn.classList.add('active');
//   tab1Btn.classList.remove('active');
//   tab2Btn.classList.remove('active');
// }

// tab3Btn.addEventListener('click', addActiveToThree);

/*const day = 'wed';

if (day === 'mon') {
  console.log('whatever');
} else if (day === 'tue') {
  console.log('whatever tue');
}

switch (day) {
  case 'mon':
    console.log('Today is monday');
    break;

  case 'tue':
    console.log('Today is tuesday');
    break;

  default:
    console.log('Not a valid day');
}*/
