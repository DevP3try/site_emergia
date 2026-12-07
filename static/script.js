// Site_Emergia - Navegacao lateral, menu mobile e "Voltar ao topo"

var sideNav = document.getElementById("sideNav");
var menuIcon = document.getElementById("menu-icon");

function menuIco(x) {
    var isOpen = x.getAttribute("aria-expanded") === "true";
    x.setAttribute("aria-expanded", String(!isOpen));
    if (isOpen) {
        closeNav();
    } else {
        openNav();
    }
}

function openNav() {
    var nav = document.getElementById("sideNav");
    nav.style.width = "250px";
}

function closeNav() {
    var nav = document.getElementById("sideNav");
    nav.style.width = "0px";
}

// Fecha o menu lateral ao clicar em um link interno ou pressionar Escape
document.addEventListener("click", function (event) {
    var nav = document.getElementById("sideNav");
    if (nav && nav.contains(event.target)) {
        var link = event.target.closest("a");
        if (link) {
            closeNav();
        }
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeNav();
    }
});

// "Voltar ao topo" - scroll suave
document.querySelectorAll('a.back-to-top').forEach(function (link) {
    link.addEventListener("click", function (event) {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});
