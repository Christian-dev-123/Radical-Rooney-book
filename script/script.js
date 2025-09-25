const menuBtn = document.getElementById("menu-btn");
const sidebar = document.getElementById("sidebar");
const icon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("active");


  if (sidebar.classList.contains("active")) {
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-times");
  } else {
    icon.classList.remove("fa-times");
    icon.classList.add("fa-bars");
  }
});
