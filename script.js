/*
let message = document.querySelector(".message");
let btn = document.querySelector(".btn");
let display = document.querySelector(".display");

btn.addEventListener("click", () => {

  let shortPut = message.value;

  display.innerHTML = shortPut;
  message.value = "";
});

*/

const write = document.querySelector(".message");
const btn = document.querySelector(".btn");

const arr = [];

btn.addEventListener("click", () => {
  if (write.value === "") return;

  pusher();
});

write.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    if (write.value === "") return;

    pusher();
  }
});

function pusher() {
  let contain = write.value;

  arr.push(contain);
  write.value = "";

  const display = document.querySelector(".display");
  display.innerHTML = "";

  arr.forEach((item) => {
    let list = document.createElement("li");

    list.textContent = item;

    display.appendChild(list);
  });
}
