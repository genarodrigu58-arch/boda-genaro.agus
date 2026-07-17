const intro = document.getElementById("intro");

window.addEventListener("load", () => {

    setTimeout(() => {

        intro.style.opacity = "0";

        setTimeout(() => {

            intro.style.display = "none";

        }, 1500);

    }, 3000);

});