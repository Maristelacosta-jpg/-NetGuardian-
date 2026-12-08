const canvas = document.getElementById("grafico");

if (!canvas) {
    throw new Error("Canvas do gráfico não encontrado");
}

const ctx = canvas.getContext("2d");

const chart = new Chart(ctx, {
    type: "line",
    data: {
        labels: [],
        datasets: [
            {
                label: "Enviados (MB)",
                borderColor: "#22c55e",
                backgroundColor: "rgba(34, 197, 94, 0.12)",
                fill: true,
                tension: 0.3,
                data: []
            },
            {
                label: "Recebidos (MB)",
                borderColor: "#38bdf8",
                backgroundColor: "rgba(56, 189, 248, 0.12)",
                fill: true,
                tension: 0.3,
                data: []
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        interaction: {
            intersect: false,
            mode: "index"
        },
        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: "Megabytes totais"
                }
            }
        }
    }
});

async function carregarDados() {
    try {
        const response = await fetch("/dados", { cache: "no-store" });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();

        document.getElementById("hostname").textContent = data.hostname;
        document.getElementById("ip").textContent = data.ip;
        document.getElementById("sistema").textContent = data.sistema_operacional;
        document.getElementById("versao").textContent = data.versao;

        chart.data.labels.push(new Date().toLocaleTimeString("pt-BR"));
        chart.data.datasets[0].data.push(data.enviados);
        chart.data.datasets[1].data.push(data.recebidos);

        if (chart.data.labels.length > 12) {
            chart.data.labels.shift();
            chart.data.datasets.forEach((dataset) => dataset.data.shift());
        }

        chart.update();
    } catch (error) {
        console.error("Erro ao buscar dados:", error);
    }
}

setInterval(carregarDados, 3000);
carregarDados();
