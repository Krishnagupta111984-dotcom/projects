const container = document.querySelector(".container");
const popupContainer = document.querySelector(".popup-container");
const joinBtn = document.querySelector(".btn");
const cancelBtn = document.querySelector(".fa-xmark");

joinBtn.addEventListener("click", () => {
  container.classList.add("active");
  popupContainer.classList.remove("active");
});

cancelBtn.addEventListener("click", () => {
  container.classList.remove("active");
  popupContainer.classList.add("active");
});
