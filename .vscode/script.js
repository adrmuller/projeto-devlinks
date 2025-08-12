document.getElementById("toggle-theme").addEventListener("click", function () {
  document.body.classList.toggle("dark");

  let icon = this.querySelector("i");
  if (document.body.classList.contains("dark")) {
    icon.classList.replace("bx-sun", "bx-moon");
  } else {
    icon.classList.replace("bx-moon", "bx-sun");
  }
});
