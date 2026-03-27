const dicas = {
    baixo: [
        "Continue mantendo bons hábitos!",
        "Você já está economizando bem.",
        "Ótimo controle de consumo!",
        "Mantenha esse padrão!",
        "Compartilhe essas práticas com outros!"
    ],
    medio: [
        "Tente reduzir o tempo de banho.",
        "Evite lavar calçada com mangueira.",
        "Reaproveite água quando possível.",
        "Feche a torneira ao escovar os dentes.",
        "Use a máquina de lavar com carga cheia."
    ],
    alto: [
        "Reduza o tempo de banho urgentemente.",
        "Verifique vazamentos na casa.",
        "Evite uso excessivo de mangueira.",
        "Use balde ao invés de mangueira.",
        "Evite desperdício ao lavar louça."
    ]
};

function pegarDica(nivel) {
    let lista = dicas[nivel];

    if (!lista) return "Sem dica disponível.";

    let index = Math.floor(Math.random() * lista.length);
    return lista[index];
}

function calc() {
    let consumo = Number(document.getElementById("consumo").value);
    let pessoas = Number(document.getElementById("pessoas").value);

    if (!consumo || !pessoas || isNaN(consumo) || isNaN(pessoas)) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    let media = consumo / pessoas;
    let consumoDiario = media / 30; // Variável calculada aqui
    let mensagem = "";
    let cor = "";
    let nivel = ""; 

    if (consumoDiario <= 150) {
        mensagem = "Consumo ideal ✅";
        cor = "green";
        nivel = "baixo";
    } else if (consumoDiario <= 175) {
        mensagem = "Consumo moderado ⚠️";
        cor = "orange";
        nivel = "medio";
    } else {
        mensagem = "Alto consumo 🚨";
        cor = "red";
        nivel = "alto";
    }

    let dica = pegarDica(nivel);
    let resultado = document.getElementById("resultado");

    resultado.style.display = "inline-block";
    resultado.style.border = `2px solid ${cor}`;
    resultado.innerText = 
        `Consumo mensal/pessoa: ${media.toFixed(2)}L
        Consumo diário/pessoa: ${consumoDiario.toFixed(2)}L
        ${mensagem}

        💡 Dica: ${dica}`;

    // Salvando no histórico com o consumo diário incluso
    let registro = {
        consumo: consumo,
        pessoas: pessoas,
        mediaMensal: media.toFixed(2),
        mediaDiaria: consumoDiario.toFixed(2),
        data: new Date().toLocaleString()
    };

    let historico = JSON.parse(localStorage.getItem("historico")) || [];
    historico.push(registro);
    localStorage.setItem("historico", JSON.stringify(historico));

    mostrarHistorico();
}

function mostrarHistorico() {
    let historico = JSON.parse(localStorage.getItem("historico")) || [];
    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    historico.forEach(item => {
        let li = document.createElement("li");
        li.innerText = `${item.data} - Diário: ${item.mediaDiaria}L / p`;
        lista.appendChild(li);
    });
}

function toggleHistorico() {
    let container = document.getElementById("historicoContainer");
    if (container.style.display === "block") {
        container.style.display = "none";
    } else {
        container.style.display = "block";
        mostrarHistorico();
    }
}