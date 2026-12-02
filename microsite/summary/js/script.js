const links = document.querySelectorAll(".contents a");
const sections = document.querySelectorAll(".block");

function updateMenu() {
  let current = "";

  sections.forEach(function (section) {
    if (section.getBoundingClientRect().top <= 200) {
      current = section.id;
    }
  });

  links.forEach(function (link) {
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

window.addEventListener("scroll", updateMenu);
updateMenu();
