// Site_Emergia - Calculadora de Indicadores de Sustentabilidade Emergica (emergy)

var presets = {
    agro: { R: 10, N: 2, F: 5 },
    datacenter: { R: 3, N: 9, F: 4 },
    solar: { R: 8, N: 1, F: 2 }
};

function calcularIndicadores() {
    var R = parseFloat(document.getElementById("calc-R").value) || 0;
    var N = parseFloat(document.getElementById("calc-N").value) || 0;
    var F = parseFloat(document.getElementById("calc-F").value) || 0;

    var Y = R + N + F;
    var percRen = Y > 0 ? (R / Y) * 100 : 0;
    var EYR = F > 0 ? Y / F : null;
    var ELR = R > 0 ? (N + F) / R : null;
    var ESI = (EYR !== null && ELR !== null) ? EYR / ELR : null;

    document.getElementById("calc-valor-Y").textContent = formatarNumero(Y) + " seJ";
    document.getElementById("calc-valor-ren").textContent = formatarNumero(percRen) + "%";
    document.getElementById("calc-valor-EYR").textContent = EYR === null ? "N/A" : formatarNumero(EYR);
    document.getElementById("calc-valor-ELR").textContent = ELR === null ? "N/A" : formatarNumero(ELR);
    document.getElementById("calc-valor-ESI").textContent = ESI === null ? "N/A" : formatarNumero(ESI);

    var classificacao = classificarESI(ESI);
    var valorClass = document.getElementById("calc-classification");
    valorClass.textContent = classificacao.label;
    valorClass.className = "calc-classification " + classificacao.cssClass;
}

function formatarNumero(valor) {
    if (valor === null || isNaN(valor)) {
        return "0.00";
    }
    return valor.toFixed(2);
}

function classificarESI(ESI) {
    if (ESI === null || isNaN(ESI)) {
        return { label: "N/A", cssClass: "calc-na" };
    }
    if (ESI > 5) {
        return { label: "Sustainable long-term", cssClass: "calc-ok" };
    }
    if (ESI >= 1) {
        return { label: "Transitional / Moderate", cssClass: "calc-ok" };
    }
    return { label: "High environmental stress", cssClass: "calc-alert" };
}

function aplicarPreset(id) {
    var preset = presets[id];
    if (!preset) {
        return;
    }
    document.getElementById("calc-R").value = String(preset.R);
    document.getElementById("calc-N").value = String(preset.N);
    document.getElementById("calc-F").value = String(preset.F);
    calcularIndicadores();
}

document.addEventListener("DOMContentLoaded", function () {
    var campos = ["calc-R", "calc-N", "calc-F"];
    campos.forEach(function (id) {
        var campo = document.getElementById(id);
        if (campo) {
            campo.addEventListener("input", calcularIndicadores);
        }
    });

    document.querySelectorAll(".calc-preset").forEach(function (botao) {
        botao.addEventListener("click", function () {
            aplicarPreset(botao.getAttribute("data-preset"));
        });
    });

    calcularIndicadores();
});
