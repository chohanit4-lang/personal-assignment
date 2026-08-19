// const button = document.querySelector("button");

// button.addEventListener("click", () => {
//   console.log("abdul rehman hello!");
// });

// 

// 

// function add(a, b) {
//   return a + b;
// }

// console.log(add(10, 20));

// const display = document.querySelector("#display");
// const buttons = document.querySelectorAll(".calculator button");

// buttons.forEach((button) => {
//   button.addEventListener("click", () => {
//     console.log(button.textContent);
//   });
// });

const display = document.querySelector("#display");
const buttons = document.querySelectorAll(".calculator button");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    display.value += button.textContent;
  });
});