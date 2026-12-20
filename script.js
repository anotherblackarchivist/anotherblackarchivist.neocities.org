let btnStart = document.querySelector("#start");
let btnStop = document.querySelector("#stop");

let intervalId;

btnStart.addEventListener("click", () => {
    intervalId = setInterval(() => {
      document.body.style.backgroundColor = generateRandomColor();
    }, 8000);
});

btnStop.addEventListener("click", () => {
  if(intervalId) clearInterval(intervalId);
});

function generateRandomColor() {
    let randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
    return randomColor;
}

