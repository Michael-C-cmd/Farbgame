"use strict";

const container = document.querySelectorAll(".container");
let dragged;

container.forEach((cont) =>
  cont.addEventListener("dragstart", (e) => {
    if (cont.dataset.container == "1") {
      dragged = e.target;
    }
  }),
);

container.forEach((cont) =>
  cont.addEventListener("dragover", (e) => {
    if (e.target.dataset.container && e.target.dataset.container !== "1") {
      e.preventDefault();
    }
  }),
);

container.forEach((cont) =>
  cont.addEventListener("drop", (e) => {
    console.log(dragged.classList);
    e.preventDefault();
    const newBox = document.createElement("div");
    newBox.classList.add(...dragged.classList);
    cont.appendChild(newBox);
  }),
);
