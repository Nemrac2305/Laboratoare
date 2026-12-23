const linkStil = document.getElementById("stylesheet");
const btnStil = document.getElementById("btn-stil");

const stilSalvat = localStorage.getItem("stil");
if (stilSalvat !== null) {
    linkStil.setAttribute("href", stilSalvat);
}

if (btnStil) {
    btnStil.addEventListener("click", function () {
        const stilCurent = linkStil.getAttribute("href");
        const stilNou = stilCurent === "css/stil1.css" ? "css/stil2.css" : "css/stil1.css";
        linkStil.setAttribute("href", stilNou);
        localStorage.setItem("stil", stilNou);
    });
}

const btnFundal = document.getElementById("btn-fundal");
const main = document.getElementById("main");
const culoriFundal = ["#F4ECF7", "#FDF2E9"];
let indexCuloare = 0;

if (btnFundal) {
    btnFundal.addEventListener("click", function () {
        main.style.backgroundColor = culoriFundal[indexCuloare];
        indexCuloare = (indexCuloare + 1) % culoriFundal.length;
    });
}

const fotografiiProprii = document.querySelectorAll('img[src*="fotoproprie"]');

fotografiiProprii.forEach(function (foto) {
    foto.addEventListener("mouseover", function () {
        foto.style.filter = "grayscale(100%)";
    });
    foto.addEventListener("mouseout", function () {
        foto.style.filter = "none";
    });
});

const btnParagrafe = document.getElementById("btn-paragrafe");

if (btnParagrafe) {
    btnParagrafe.addEventListener("click", function () {
        if (document.getElementById("paragraf-inainte")) {
            return;
        }

        const tabel = document.querySelector("#main table");

        const paragrafInainte = document.createElement("p");
        paragrafInainte.id = "paragraf-inainte";
        paragrafInainte.textContent = "Paragraf adăugat cu JS înaintea tabelului – Tudoroiu Carmen-Mihaela";
        tabel.parentNode.insertBefore(paragrafInainte, tabel);

        const paragrafDupa = document.createElement("p");
        paragrafDupa.id = "paragraf-dupa";
        paragrafDupa.textContent = "Paragraf adăugat cu JS după tabel – Tudoroiu Carmen-Mihaela";
        tabel.parentNode.insertBefore(paragrafDupa, tabel.nextSibling);
    });
}
