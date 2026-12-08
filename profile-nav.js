const menu = document.querySelector(".nav-toggle");
const navigation = document.getElementById("profile-navigation");
const phone = window.matchMedia("(max-width: 640px)");

function setNavigation(expanded) {
  menu.hidden = !phone.matches;
  menu.setAttribute("aria-expanded", String(expanded));
  navigation.hidden = phone.matches && !expanded;
}

menu.addEventListener("click", () => setNavigation(navigation.hidden));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && phone.matches && !navigation.hidden) {
    setNavigation(false);
    menu.focus();
  }
});
phone.addEventListener("change", () => setNavigation(false));
setNavigation(false);
