const toggle = document.getElementById("themeToggle");
const body = document.body;

// If user toggles switch:
toggle.addEventListener("change", () => {
  body.classList.toggle("dark");
  body.classList.toggle("light");
});

// Ensure default state matches checkbox if reloaded
if (toggle.checked) {
  body.classList.add("dark");
  body.classList.remove("light");
}
