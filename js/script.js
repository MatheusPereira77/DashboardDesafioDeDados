// ============================================================
// BASE DE DADOS COMPLETA (40 entregas - amostra representativa)
// ============================================================
const allDeliveriesData = [
    { id: "ENT-001", regiao: "Norte", transportadora: "Expresso Norte", dataPrevista: "10/02/2025", dataReal: "18/02/2025", atrasoDias: 8 },
    { id: "ENT-002", regiao: "Norte", transportadora: "Expresso Norte", dataPrevista: "15/02/2025", dataReal: "22/02/2025", atrasoDias: 7 },
    { id: "ENT-003", regiao: "Norte", transportadora: "Log Brasil", dataPrevista: "20/02/2025", dataReal: "20/02/2025", atrasoDias: 0 },
    { id: "ENT-004", regiao: "Nordeste", transportadora: "Trans Rápido", dataPrevista: "05/02/2025", dataReal: "10/02/2025", atrasoDias: 5 },
    { id: "ENT-005", regiao: "Nordeste", transportadora: "Trans Rápido", dataPrevista: "12/02/2025", dataReal: "19/02/2025", atrasoDias: 7 },
    { id: "ENT-006", regiao: "Nordeste", transportadora: "Log Brasil", dataPrevista: "18/02/2025", dataReal: "20/02/2025", atrasoDias: 2 },
    { id: "ENT-007", regiao: "Centro-Oeste", transportadora: "Sul Log", dataPrevista: "22/02/2025", dataReal: "25/02/2025", atrasoDias: 3 },
    { id: "ENT-008", regiao: "Centro-Oeste", transportadora: "Expresso Norte", dataPrevista: "01/03/2025", dataReal: "04/03/2025", atrasoDias: 3 },
    { id: "ENT-009", regiao: "Sudeste", transportadora: "Log Brasil", dataPrevista: "10/02/2025", dataReal: "12/02/2025", atrasoDias: 2 },
    { id: "ENT-010", regiao: "Sudeste", transportadora: "Trans Rápido", dataPrevista: "14/02/2025", dataReal: "14/02/2025", atrasoDias: 0 },
    { id: "ENT-011", regiao: "Sudeste", transportadora: "Sul Log", dataPrevista: "20/02/2025", dataReal: "21/02/2025", atrasoDias: 1 },
    { id: "ENT-012", regiao: "Sul", transportadora: "Sul Log", dataPrevista: "05/02/2025", dataReal: "06/02/2025", atrasoDias: 1 },
    { id: "ENT-013", regiao: "Sul", transportadora: "Expresso Norte", dataPrevista: "19/02/2025", dataReal: "23/02/2025", atrasoDias: 4 },
    { id: "ENT-014", regiao: "Sul", transportadora: "Log Brasil", dataPrevista: "25/02/2025", dataReal: "25/02/2025", atrasoDias: 0 },
    { id: "ENT-015", regiao: "Norte", transportadora: "Trans Rápido", dataPrevista: "08/02/2025", dataReal: "16/02/2025", atrasoDias: 8 },
    { id: "ENT-016", regiao: "Nordeste", transportadora: "Expresso Norte", dataPrevista: "17/02/2025", dataReal: "24/02/2025", atrasoDias: 7 },
    { id: "ENT-017", regiao: "Centro-Oeste", transportadora: "Log Brasil", dataPrevista: "12/02/2025", dataReal: "14/02/2025", atrasoDias: 2 },
    { id: "ENT-018", regiao: "Sudeste", transportadora: "Expresso Norte", dataPrevista: "28/02/2025", dataReal: "03/03/2025", atrasoDias: 3 },
    { id: "ENT-019", regiao: "Sudeste", transportadora: "Sul Log", dataPrevista: "01/03/2025", dataReal: "01/03/2025", atrasoDias: 0 },
    { id: "ENT-020", regiao: "Norte", transportadora: "Sul Log", dataPrevista: "14/02/2025", dataReal: "20/02/2025", atrasoDias: 6 },
    { id: "ENT-021", regiao: "Nordeste", transportadora: "Sul Log", dataPrevista: "22/02/2025", dataReal: "28/02/2025", atrasoDias: 6 },
    { id: "ENT-022", regiao: "Centro-Oeste", transportadora: "Trans Rápido", dataPrevista: "19/02/2025", dataReal: "22/02/2025", atrasoDias: 3 },
    { id: "ENT-023", regiao: "Norte", transportadora: "Log Brasil", dataPrevista: "02/02/2025", dataReal: "09/02/2025", atrasoDias: 7 },
    { id: "ENT-024", regiao: "Sudeste", transportadora: "Trans Rápido", dataPrevista: "07/02/2025", dataReal: "08/02/2025", atrasoDias: 1 },
    { id: "ENT-025", regiao: "Sul", transportadora: "Trans Rápido", dataPrevista: "21/02/2025", dataReal: "22/02/2025", atrasoDias: 1 },
    { id: "ENT-026", regiao: "Nordeste", transportadora: "Expresso Norte", dataPrevista: "15/02/2025", dataReal: "23/02/2025", atrasoDias: 8 },
    { id: "ENT-027", regiao: "Centro-Oeste", transportadora: "Expresso Norte", dataPrevista: "24/02/2025", dataReal: "28/02/2025", atrasoDias: 4 },
    { id: "ENT-028", regiao: "Sudeste", transportadora: "Log Brasil", dataPrevista: "18/02/2025", dataReal: "18/02/2025", atrasoDias: 0 },
    { id: "ENT-029", regiao: "Sul", transportadora: "Expresso Norte", dataPrevista: "05/02/2025", dataReal: "12/02/2025", atrasoDias: 7 },
    { id: "ENT-030", regiao: "Norte", transportadora: "Trans Rápido", dataPrevista: "11/02/2025", dataReal: "19/02/2025", atrasoDias: 8 },
    { id: "ENT-031", regiao: "Nordeste", transportadora: "Log Brasil", dataPrevista: "27/02/2025", dataReal: "01/03/2025", atrasoDias: 2 },
    { id: "ENT-032", regiao: "Centro-Oeste", transportadora: "Sul Log", dataPrevista: "13/02/2025", dataReal: "15/02/2025", atrasoDias: 2 },
    { id: "ENT-033", regiao: "Sudeste", transportadora: "Expresso Norte", dataPrevista: "09/02/2025", dataReal: "12/02/2025", atrasoDias: 3 },
    { id: "ENT-034", regiao: "Sul", transportadora: "Log Brasil", dataPrevista: "26/02/2025", dataReal: "26/02/2025", atrasoDias: 0 },
    { id: "ENT-035", regiao: "Norte", transportadora: "Sul Log", dataPrevista: "03/03/2025", dataReal: "11/03/2025", atrasoDias: 8 },
    { id: "ENT-036", regiao: "Nordeste", transportadora: "Trans Rápido", dataPrevista: "01/03/2025", dataReal: "09/03/2025", atrasoDias: 8 },
    { id: "ENT-037", regiao: "Sudeste", transportadora: "Sul Log", dataPrevista: "10/03/2025", dataReal: "10/03/2025", atrasoDias: 0 },
    { id: "ENT-038", regiao: "Centro-Oeste", transportadora: "Log Brasil", dataPrevista: "04/03/2025", dataReal: "07/03/2025", atrasoDias: 3 },
    { id: "ENT-039", regiao: "Sul", transportadora: "Expresso Norte", dataPrevista: "12/03/2025", dataReal: "18/03/2025", atrasoDias: 6 },
    { id: "ENT-040", regiao: "Norte", transportadora: "Log Brasil", dataPrevista: "09/03/2025", dataReal: "15/03/2025", atrasoDias: 6 }
];

// Adiciona campo 'status' dinâmico
allDeliveriesData.forEach(d => {
    d.status = d.atrasoDias > 0 ? "Atrasado" : "No Prazo";
});

// Estado dos filtros
let currentFilters = { regiao: "all", transportadora: "all", status: "all" };
let chartCarrier, chartRegion;

// Função para filtrar dados
function filterData(data, filters) {
    return data.filter(item => {
        if (filters.regiao !== "all" && item.regiao !== filters.regiao) return false;
        if (filters.transportadora !== "all" && item.transportadora !== filters.transportadora) return false;
        if (filters.status !== "all" && item.status !== filters.status) return false;
        return true;
    });
}

// Popular filtros com valores únicos
function populateFilters() {
    const regioes = [...new Set(allDeliveriesData.map(d => d.regiao))].sort();
    const transportadoras = [...new Set(allDeliveriesData.map(d => d.transportadora))].sort();
    const regSelect = document.getElementById("filterRegiao");
    const transSelect = document.getElementById("filterTransportadora");
    regSelect.innerHTML = '<option value="all">Todas as regiões</option>' + regioes.map(r => `<option value="${r}">${r}</option>`).join('');
    transSelect.innerHTML = '<option value="all">Todas</option>' + transportadoras.map(t => `<option value="${t}">${t}</option>`).join('');
}

// Atualizar dashboard (KPIs, gráficos, rankings, tabelas)
function updateDashboard() {
    const filtered = filterData(allDeliveriesData, currentFilters);
    const total = filtered.length;
    const atrasadas = filtered.filter(d => d.status === "Atrasado");
    const totalAtrasos = atrasadas.length;
    const taxaAtraso = total === 0 ? 0 : (totalAtrasos / total) * 100;
    const somaAtraso = filtered.reduce((sum, d) => sum + d.atrasoDias, 0);
    const mediaAtraso = total === 0 ? 0 : somaAtraso / total;
    const criticas = filtered.filter(d => d.atrasoDias > 5).length;

    // KPIs
    document.getElementById("totalEntregas").innerText = total;
    document.getElementById("taxaAtraso").innerHTML = taxaAtraso.toFixed(1) + '<span class="kpi-unit">%</span>';
    document.getElementById("mediaAtraso").innerHTML = mediaAtraso.toFixed(1) + '<span class="kpi-unit"> dias</span>';
    document.getElementById("entregasCriticas").innerText = criticas;

    const alertDiv = document.getElementById("alertaTaxa");
    if (taxaAtraso > 35) alertDiv.innerHTML = '<i class="fas fa-exclamation-circle"></i> Atenção: alta taxa de atraso!';
    else if (taxaAtraso > 20) alertDiv.innerHTML = '<i class="fas fa-chart-line"></i> Atraso moderado, monitorar';
    else alertDiv.innerHTML = '<i class="fas fa-check-circle"></i> Indicador controlado';

    // Gráfico 1: média por transportadora
    const carriers = [...new Set(allDeliveriesData.map(d => d.transportadora))];
    const carrierAvg = carriers.map(c => {
        const deliveries = filtered.filter(d => d.transportadora === c);
        const sum = deliveries.reduce((s, d) => s + d.atrasoDias, 0);
        const count = deliveries.length;
        return { carrier: c, avg: count === 0 ? 0 : sum / count };
    }).sort((a,b) => b.avg - a.avg);
    
    if (chartCarrier) chartCarrier.destroy();
    const ctx1 = document.getElementById("chartCarrier").getContext("2d");
    chartCarrier = new Chart(ctx1, {
        type: 'bar',
        data: { labels: carrierAvg.map(c => c.carrier), datasets: [{ label: 'Média de atraso (dias)', data: carrierAvg.map(c => c.avg), backgroundColor: '#f39c12' }] },
        options: { responsive: true, maintainAspectRatio: true }
    });
    
    const rankHtml = carrierAvg.map((c, idx) => `<div class="rank-item"><span>${idx+1}. ${c.carrier}</span><span class="rank-value">${c.avg.toFixed(1)} dias</span></div>`).join('');
    document.getElementById("rankTransportadoras").innerHTML = `<div class="card-title" style="font-size:0.9rem;">📊 Ranking (média atraso)</div>${rankHtml || '<div>Sem dados</div>'}`;

    // Gráfico 2: por região (atrasadas vs no prazo)
    const regioes = [...new Set(allDeliveriesData.map(d => d.regiao))].sort();
    const atrasadasPorRegiao = regioes.map(r => filtered.filter(d => d.regiao === r && d.status === "Atrasado").length);
    const noPrazoPorRegiao = regioes.map(r => filtered.filter(d => d.regiao === r && d.status === "No Prazo").length);
    if (chartRegion) chartRegion.destroy();
    const ctx2 = document.getElementById("chartRegionStatus").getContext("2d");
    chartRegion = new Chart(ctx2, {
        type: 'bar',
        data: { labels: regioes, datasets: [{ label: 'Atrasadas', data: atrasadasPorRegiao, backgroundColor: '#e67e22' }, { label: 'No Prazo', data: noPrazoPorRegiao, backgroundColor: '#2ecc71' }] },
        options: { scales: { y: { beginAtZero: true, title: { display: true, text: 'Quantidade de entregas' } } }, responsive: true }
    });

    // Ranking % atraso por região
    const percRegiao = regioes.map(r => {
        const totalReg = filtered.filter(d => d.regiao === r).length;
        const atrasoReg = filtered.filter(d => d.regiao === r && d.status === "Atrasado").length;
        return { regiao: r, perc: totalReg === 0 ? 0 : (atrasoReg/totalReg)*100 };
    }).sort((a,b) => b.perc - a.perc);
    document.getElementById("rankRegioesAtraso").innerHTML = `<div class="card-title" style="font-size:0.9rem;">📍 % Atraso por região</div>` + percRegiao.map(r => `<div class="rank-item"><span>${r.regiao}</span><span class="rank-value">${r.perc.toFixed(0)}%</span></div>`).join('');

    // Tabela de priorização (top 5 maiores atrasos)
    const top5 = [...filtered].sort((a,b) => b.atrasoDias - a.atrasoDias).slice(0,5);
    const topBody = document.getElementById("topDelaysBody");
    if (top5.length === 0) topBody.innerHTML = '<tr><td colspan="7">Nenhuma entrega crítica nos filtros</td></tr>';
    else {
        topBody.innerHTML = top5.map(d => `<tr style="background:#fff6e8;"><td><strong>${d.id}</strong></td><td>${d.regiao}</td><td>${d.transportadora}</td><td>${d.dataPrevista}</td><td>${d.dataReal}</td><td class="delay-highlight">${d.atrasoDias} dias</td><td><span class="status-atrasado">Atrasado</span></td></tr>`).join('');
    }

    // Tabela completa (filtrada)
    const fullTableBody = document.getElementById("fullTableBody");
    fullTableBody.innerHTML = filtered.map(d => `
        <tr style="${d.atrasoDias > 5 ? 'background:#fff2f0;' : ''}">
            <td>${d.id}</td><td>${d.regiao}</td><td>${d.transportadora}</td>
            <td>${d.dataPrevista}</td><td>${d.dataReal}</td>
            <td class="${d.atrasoDias > 0 ? 'delay-highlight' : ''}">${d.atrasoDias}</td>
            <td><span class="${d.status === 'Atrasado' ? 'status-atrasado' : 'status-ontime'}">${d.status}</span></td>
        </tr>
    `).join('');
}

// Eventos dos filtros e reset
function bindEvents() {
    document.getElementById("filterRegiao").addEventListener("change", (e) => { currentFilters.regiao = e.target.value; updateDashboard(); });
    document.getElementById("filterTransportadora").addEventListener("change", (e) => { currentFilters.transportadora = e.target.value; updateDashboard(); });
    document.getElementById("filterStatus").addEventListener("change", (e) => { currentFilters.status = e.target.value; updateDashboard(); });
    document.getElementById("resetFilters").addEventListener("click", () => {
        currentFilters = { regiao: "all", transportadora: "all", status: "all" };
        document.getElementById("filterRegiao").value = "all";
        document.getElementById("filterTransportadora").value = "all";
        document.getElementById("filterStatus").value = "all";
        updateDashboard();
    });
}

// Inicialização
function init() {
    populateFilters();
    bindEvents();
    updateDashboard();
}
init();