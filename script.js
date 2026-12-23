
// PINDAH HALAMAN
function nextPage(current, next) {

    let oldPage = document.getElementById(current);
    let newPage = document.getElementById(next);

    oldPage.style.opacity = "0";

    setTimeout(() => {

        oldPage.classList.add("hidden");

        newPage.classList.remove("hidden");
        newPage.style.opacity = "0";

        setTimeout(() => {
            newPage.style.opacity = "1";
        }, 50);

    }, 700);
}


// ANIMASI LOVE BERTERBANGAN
function createLove() {

    let love = document.createElement("div");

    love.className = "float";

    love.innerHTML = ["❤️", "💗", "💕", "💖", "💘","I LOVE YOU","SELAMAT SAYANG🤭🤭"][
        Math.floor(Math.random() * 7)
    ];

    love.style.left = Math.random() * 100 + "vw";

    love.style.fontSize =
        (15 + Math.random() * 25) + "px";

    love.style.animationDuration =
        (4 + Math.random() * 4) + "s";

    document.body.appendChild(love);

    setTimeout(() => {
        love.remove();
    }, 9000);
}


// JALANKAN ANIMASI OTOMATIS
setInterval(createLove, 350);
