const btnDesconto = document.getElementById("btn-desconto");
const modalDesconto = document.getElementById("modal-desconto");

const btnParcelas = document.getElementById("btn-parcelas");
const modalParcelas = document.getElementById("modal-parcelas");

const btnInvestimentos = document.getElementById("btn-investimentos");
const modalInvestimentos = document.getElementById("modal-investimentos");

const btnDespesas = document.getElementById("btn-despesas");
const modalDespesas = document.getElementById("modal-despesas");

let modalAtivo = null;
let botaoAnterior = null;


function abrirModal(modal) {

    botaoAnterior = document.activeElement;

    modal.hidden = false;
    modalAtivo = modal;

    document.body.style.overflow = "hidden";

    modal.querySelector("input").focus();

}

function fecharModal(modal) {

    modal.hidden = true;
    modalAtivo = null;

    document.body.style.overflow = "";

    if (botaoAnterior) {
        botaoAnterior.focus();
    }

}

btnDesconto.addEventListener("click", function () {
    abrirModal(modalDesconto);
});

btnParcelas.addEventListener("click", function () {
    abrirModal(modalParcelas);
});

btnInvestimentos.addEventListener("click", function () {
    abrirModal(modalInvestimentos);
});

btnDespesas.addEventListener("click", function () {
    abrirModal(modalDespesas);
});

const modais = document.querySelectorAll(".modal");

for (const modal of modais) {

    const fechar = modal.querySelector(".fechar-modal");

    fechar.addEventListener("click", function () {
        fecharModal(modal);
    });

    modal.addEventListener("click", function (evento) {

        if (evento.target === modal) {
            fecharModal(modal);
        }

    });

}

document.addEventListener("keydown", function (evento) {

    if (evento.key === "Escape" && modalAtivo !== null) {
        fecharModal(modalAtivo);
    }

    if (evento.key === "Tab" && modalAtivo !== null) {

        const elementos = modalAtivo.querySelectorAll("button, input");

        const primeiro = elementos[0];
        const ultimo = elementos[elementos.length - 1];

        if (evento.shiftKey && document.activeElement === primeiro) {

            evento.preventDefault();
            ultimo.focus();

        } else if (!evento.shiftKey && document.activeElement === ultimo) {

            evento.preventDefault();
            primeiro.focus();

        }

    }

});

function lerNumero(id) {

    return document.getElementById(id).valueAsNumber;

}

function numeroValido(valor) {

    return Number.isFinite(valor) && valor >= 0;

}

function inteiroPositivo(valor) {

    return Number.isSafeInteger(valor) && valor > 0;

}

function formatarMoeda(valor) {

    return valor.toLocaleString("pt-BR", {

        style: "currency",
        currency: "BRL"

    });

}

function mostrarResultados(id1, valor1, id2, valor2) {

    if (!Number.isFinite(valor1) || !Number.isFinite(valor2)) {

        alert("Resultado fora do limite numérico.");
        return;

    }

    document.getElementById(id1).textContent = formatarMoeda(valor1);

    document.getElementById(id2).textContent = formatarMoeda(valor2);

}

function calcularDesconto() {

    const valor = lerNumero("valor-original");
    const percentual = lerNumero("percentual-desconto");

    if (!numeroValido(valor) || !numeroValido(percentual) || percentual > 100) {

        alert("Informe um valor válido e um desconto entre 0 e 100%.");
        return;

    }

    const desconto = valor * (percentual / 100);

    const valorFinal = valor - desconto;

    mostrarResultados(
        "resultado-desconto", desconto,
        "resultado-valor-final", valorFinal
    );

}

document.getElementById("calcular-desconto")
    .addEventListener("click", calcularDesconto);

function calcularParcelas() {

    const valor = lerNumero("valor-compra");
    const quantidade = lerNumero("quantidade-parcelas");
    const juros = lerNumero("juros-parcelas");

    if (!numeroValido(valor) || !inteiroPositivo(quantidade) || !numeroValido(juros)) {

        alert("Informe valores válidos e uma quantidade inteira de parcelas.");
        return;

    }

    const taxa = juros / 100;

    let parcela;

    if (taxa === 0) {

        parcela = valor / quantidade;

    } else {

        parcela = valor * taxa / (1 - Math.pow(1 + taxa, -quantidade));

    }

    const total = parcela * quantidade;

    mostrarResultados(
        "resultado-parcela", parcela,
        "resultado-total-compra", total
    );

}

document.getElementById("calcular-parcelas")
    .addEventListener("click", calcularParcelas);

function calcularInvestimentos() {

    const inicial = lerNumero("valor-inicial");
    const aporte = lerNumero("aporte-mensal");
    const juros = lerNumero("taxa-rendimento");
    const meses = lerNumero("periodo-investimento");

    if (!numeroValido(inicial) || !numeroValido(aporte) ||
        !numeroValido(juros) || !inteiroPositivo(meses) || meses > 1200) {

        alert("Informe valores válidos e um período de 1 a 1200 meses.");
        return;

    }

    const taxa = juros / 100;

    let saldo = inicial;

    for (let mes = 1; mes <= meses; mes++) {

        saldo = saldo * (1 + taxa) + aporte;

    }

    const totalInvestido = inicial + aporte * meses;

    mostrarResultados(
        "resultado-total-investido", totalInvestido,
        "resultado-valor-acumulado", saldo
    );

}

document.getElementById("calcular-investimentos")
    .addEventListener("click", calcularInvestimentos);

function calcularDespesas() {

    const valor = lerNumero("valor-despesa");
    const pessoas = lerNumero("quantidade-pessoas");

    if (!numeroValido(valor) || !inteiroPositivo(pessoas)) {

        alert("Informe um valor válido e uma quantidade inteira de pessoas.");
        return;

    }

    const valorPessoa = valor / pessoas;

    mostrarResultados(
        "resultado-total-despesa", valor,
        "resultado-valor-pessoa", valorPessoa
    );

}

document.getElementById("calcular-despesas")
    .addEventListener("click", calcularDespesas);
