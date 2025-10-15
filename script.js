document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("changeColor");
    const body = document.body;

    if (localStorage.getItem("mode") === "light") {
        body.classList.add("light-mode");
    }

    btn.addEventListener("click", () => {
        body.classList.toggle("light-mode");


        if (body.classList.contains("light-mode")) {
            localStorage.setItem("mode", "light");
        } else {
            localStorage.setItem("mode", "dark");
        }
    });
});