// theme.js - modo escuro e foco por teclado (acessibilidade)
(function(){
  const themeToggle = document.getElementById("toggleTheme");
  // set initial state
  document.addEventListener("DOMContentLoaded", () => {
    const saved = localStorage.getItem("theme");
    if(saved==="dark"){ document.body.classList.add("dark-theme"); if(themeToggle) themeToggle.setAttribute("aria-pressed","true"); }
  });

  if(themeToggle){
    themeToggle.addEventListener("click", () => {
      const isDark = document.body.classList.toggle("dark-theme");
      themeToggle.setAttribute("aria-pressed", isDark ? "true" : "false");
      localStorage.setItem("theme", isDark ? "dark" : "light");
    });
  }

  // keyboard focus detection for visible outlines
  document.addEventListener("keydown", (e) => {
    if(e.key === "Tab") document.body.classList.add("user-is-tabbing");
  });
})();
