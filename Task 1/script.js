window.addEventListener("scroll", () => {
  document.getElementById("nav").style.background =
    window.scrollY > 50 ? "#000" : "rgba(0,0,0,0.6)";
});