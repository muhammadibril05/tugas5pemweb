const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", function () {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});

// Efek muncul saat halaman dibuka
window.onload = () => {

    document.querySelector(".hero-text").style.opacity = "1";
    document.querySelector(".hero-image").style.opacity = "1";

};