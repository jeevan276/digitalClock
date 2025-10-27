//

function updateClock() {
  const hourEl = document.getElementById("hour");
  const minutesEl = document.getElementById("minutes");
  const secondEl = document.getElementById("second");
  const ampmEl = document.getElementById("amPM");

  const currentTime = new Date();

  let hours = currentTime.getHours();
  let minutes = currentTime.getMinutes();
  let second = currentTime.getSeconds();

  let ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;
  hours = hours ? hours : 12;

  hours = String(hours).padStart(2, "0");
  minutes = String(minutes).padStart(2, "0");
  second = String(second).padStart(2, "0");

  hourEl.textContent = `${hours} :`;
  minutesEl.textContent = `${minutes} :`;
  secondEl.textContent = `${second} `;
  ampmEl.textContent = `${ampm}`;
}
updateClock();
setInterval(updateClock, 1000);
