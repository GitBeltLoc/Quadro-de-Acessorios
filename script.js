const EQUIPAMENTOS_POR_CATEGORIA = {
  TRANSFORMADORES: [
    "TF-23-1000",
    "TF-21-500",
    "TF-22-500",
    "TF-20-300",
    "TF-16-150",
    "TF-17-150",
    "TF-18-150",
    "TF-19-150",
    "TF-12-75",
    "TF-13-75",
    "TF-14-75",
    "TF-15-75",
    "TF-11-100",
    "TF-09-50",
    "TF-06-45",
    "TF-07-45",
    "TF-08-45",
    "TF-10-40",
    "TF-05-30",
    "TF-04-05",
    "TF-02-03",
    "TF-03-03",
    "TF-01-02"
  ],

  QTA: [
    "QTA-06-400",
    "QTA-04-200",
    "QTA-04-55",
    "QTA-04-95",
    "QTA-05-600",
    "QTA-QTM-1250",
    "QTA-07-800",
    "QTA-01-800",
    "QTA-02-275",
    "QTA-03-95"
  ],

  QTM: [
    "QTM-03-400",
    "QTM-04-400",
    "QTM-06-400",
    "QTM-07-400",
    "QTM-05-500",
    "QTM-01-600",
    "QTM-02-1600",
    "QTM-08-250",
    "QTM-09-250",
    "QTM-10-250",
    "REV-01-60",
    "REV-02-160"
  ],

  LINK: [
    "LINK-75-25/20",
    "LINK-76-25/30",
    "LINK-02-16/42",
    "LINK-25-10/13,5",
    "LINK-01-16/16,5",
    "LINK-16/11,5",
    "LINK-16/14",
    "LINK-41-35/30",
    "LINK-43-16/14",
    "LINK-46-16/12,5",
    "LINK-48-16/8,5",
    "LINK-75-16/50",
    "LINK-34-25/11",
    "LINK-74-15/25",
    "LINK-03-35/33",
    "LINK-04-35/21",
    "LINK-05-35/9",
    "LINK-06-35/37",
    "LINK-07-35-31,5",
    "LINK-08-35/26",
    "LINK-09-35/13",
    "LINK-10-35/22",
    "LINK-11-35/22",
    "LINK-26-35/14",
    "LINK-27-35/16",
    "LINK-29-35/40",
    "LINK-32-35/35",
    "LINK-44-35/9,5",
    "LINK-45-35/8",
    "LINK-47-35/11",
    "LINK-49-35/8",
    "LINK-51-35/8,5",
    "LINK-55-35/10",
    "LINK-12-50/30",
    "LINK-13-50/21",
    "LINK-14-50/23",
    "LINK-15-50/13",
    "LINK-31-50/30",
    "LINK-35-50/25",
    "LINK-40-50/13",
    "LINK-52-35/24,5",
    "LINK-53-50/27",
    "LINK-54-50/27",
    "LINK-16-70/12",
    "LINK-17-70/25",
    "LINK-18-70/22",
    "LINK-61-70/15",
    "LINK-62-70/20",
    "LINK-63-70/20",
    "LINK-19-95/12",
    "LINK-21-95/10",
    "LINK-33-95/8",
    "LINK-36-95/10",
    "LINK-66-95/25",
    "LINK-67-95/16",
    "LINK-68-95/16",
    "LINK-69-95/23",
    "LINK-20-120/16",
    "LINK-22-120/15",
    "LINK-23-120/20",
    "LINK-24-120/18",
    "LINK-28-120/30",
    "LINK-30-120/10",
    "LINK-64-120/15",
    "LINK-72-120/34",
    "LINK-73-120/30",
    "LINK-56-185/18",
    "LINK-60-185/18",
    "LINK-70-185/9",
    "LINK-71-185/9",
    "LINK-36-240/20",
    "LINK-37-240/22",
    "LINK-38-240/20",
    "LINK-39-240/20",
    "LINK-57-240/10",
    "LINK-58-240/21",
    "LINK-59-240/30",
    "LINK-65-240/6",
    "LINK-72-240/13",
    "LINK-74-240/18"
  ],

  JUMPER: [
    "JP-20-25/4,9",
    "JP-27-150/3",
    "JP-15-16/2",
    "JP-01-25/6",
    "JP-02-35/4",
    "JP-03-35/3,5",
    "JP-23-35/05",
    "JP-25-50/3",
    "JP-52-35/4",
    "JP-04-50/5",
    "JP-05-50/3,5",
    "JP-06-50/5",
    "JP-28-50/3",
    "JP-29-50/3",
    "JP-21-70/5,9",
    "JP-24-70/3",
    "JP-26-70/3",
    "JP-51-70/5",
    "JP-07-95/6,5",
    "JP-08-95/5",
    "JP-09-95/5,5",
    "JP-16-95/5,5",
    "JP-17-95/5",
    "JP-18-95/4,5",
    "JP-19-95/4",
    "JP-10-120/4",
    "JP-11-120/6",
    "JP-12-120/3",
    "JP-13-120/4,4",
    "JP-40-120/3",
    "JP-41-120/4",
    "JP-42-120/3",
    "JP-43-120/5",
    "JP-44-120/4",
    "JP-54-120/4",
    "JP-55-120/4",
    "JP-14-6/6",
    "JP-30-240/5",
    "JP-31-240/5",
    "JP-32-240/5",
    "JP-34-240/6",
    "JP-35-240/6",
    "JP-36-240/6",
    "JP-45-240/2",
    "JP-46-240/2",
    "JP-47-240/2",
    "JP-48-240/2",
    "JP-33-185/5",
    "JP-37-185/6"
  ],

  CABO_NEUTRO: [
    "CN-01-35/11,5",
    "CN-02-35/10,5",
    "CN-03-35/7",
    "CN-07-35/13",
    "CN-08-35/10",
    "CN-09-35/8",
    "CN-10-35/21,4",
    "CN-04-50/6",
    "CN-05-70/11",
    "CN-06-95/13,5",
    "CN-11-95/10"
  ],

  PONTA_UNICA: [
    "PU-01-35/22",
    "PU-02-50/10",
    "PU-03-70/16",
    "PU-04-50/12",
    "PU-05-240/10",
    "PU-06-240/9",
    "PU-07-240/11",
    "PU-08-240/21",
    "PU-09-240/21",
    "PU-10-240/21",
    "PU-11-240/21A",
    "PU-22-240/10",
    "PU-23-185/13",
    "PU-24-240/13",
    "PU-25-240/17"
  ],

  TANQUES: [
    "TANQUE 01 - 1000",
    "TANQUE 02 - 2000",
    "TANQUE 03 - 250",
    "TANQUE 04 -120",
    "TANQUE 05 - 1000",
    "TANQUE 06 -1000",
    "TANQUE 07 - 250",
    "TANQUE 08 - 120",
    "TANQUE 09 - 100",
    "TANQUE-10-1000",
    "TANQUE-11-1000"
  ],

  BACIAS: [
    "BC-01",
    "BC-02",
    "BC-03",
    "BC-04",
    "BC-05",
    "BC-06",
    "BC-07",
    "BC-08",
    "BC-09",
    "BC-10",
    "BC-11",
    "BC-12",
    "BC-13",
    "BC-14",
    "BC-15",
    "BC-16",
    "BC-17",
    "BC-18",
    "BC-19",
    "BC-20",
    "BC-21",
    "BC-22",
    "BC-23",
    "BC-24",
    "BC-25",
    "BC-26",
    "BC-27",
    "BC-28",
    "BC-29",
    "BC-30",
    "BC-31",
    "BC-32",
    "BC-33",
    "BC-34",
    "BC-35",
    "BC-36"
  ]
};

const LABELS_CATEGORIA = {
  TODOS: "TOTAL",
  TRANSFORMADORES: "TRANSFORMADORES",
  QTA: "QTA",
  QTM: "QTM",
  LINK: "LINK",
  JUMPER: "JUMPER",
  CABO_NEUTRO: "CABO NEUTRO",
  PONTA_UNICA: "PONTA ÚNICA",
  TANQUES: "TANQUES",
  BACIAS: "BACIAS"
};

const CATEGORIAS_COM_BITOLA = ["LINK", "JUMPER", "CABO_NEUTRO"];

let filtroCategoria = "TODOS";
let filtroBitola = "TODAS";

const TODOS_ITENS = Object.entries(EQUIPAMENTOS_POR_CATEGORIA).flatMap(([categoria, lista]) =>
  lista.map(nome => ({
    nomeOriginal: nome,
    nomeNormalizado: normalizarEquipamento(nome),
    categoria,
    bitola: extrairBitola(nome)
  }))
);

const MAPA_ITENS = new Map(TODOS_ITENS.map(item => [item.nomeNormalizado, item]));

function normalizarTexto(texto) {
  return (texto || "")
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

function normalizarEquipamento(nome) {
  return (nome || "")
    .toString()
    .replace(/\uFEFF/g, "")
    .trim()
    .replace(/\s+/g, " ")
    .replace(/\s*-\s*/g, "-")
    .replace(/(\d)A\b/gi, "$1")
    .toUpperCase();
}

function extrairBitola(nome) {
  const texto = (nome || "").toUpperCase();

  let match = texto.match(/^[A-Z]+-\d+-([0-9]+)(?:[\/-]|$)/);
  if (match) return parseInt(match[1], 10);

  match = texto.match(/^[A-Z]+-([0-9]+)(?:\/|$)/);
  if (match) return parseInt(match[1], 10);

  return null;
}

function interpretarPrazo(prazoStr) {
  if (!prazoStr) return null;

  const valor = prazoStr.trim();
  const partes = valor.split("/");
  if (partes.length < 2) return null;

  const dia = parseInt(partes[0], 10);
  const mes = parseInt(partes[1], 10) - 1;
  const ano = partes[2] ? parseInt(partes[2], 10) : new Date().getFullYear();

  const dataPrazo = new Date(ano, mes, dia);
  if (isNaN(dataPrazo.getTime())) return null;

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  dataPrazo.setHours(0, 0, 0, 0);

  let cor = "prazo-futuro";
  if (dataPrazo.getTime() === hoje.getTime()) cor = "prazo-hoje";
  if (dataPrazo < hoje) cor = "prazo-atrasado";

  return {
    texto: valor,
    cor
  };
}

function extrairPrazoDoTexto(texto) {
  if (!texto) return null;
  const match = texto.match(/prazo\s*:\s*([\d/]+)/i);
  return match ? interpretarPrazo(match[1]) : null;
}

function interpretarLocal(localBruto, contratoBruto, categoria) {
  const local = (localBruto || "").trim();
  const contrato = (contratoBruto || "").trim();

  if (!local) {
    return {
      status: "disponivel",
      cliente: "",
      obs: "",
      prazo: null,
      contrato
    };
  }

  const textoNormalizado = normalizarTexto(local);
  const apenasTransformadorEntraEmManutencao = categoria === "TRANSFORMADORES";

  if (apenasTransformadorEntraEmManutencao) {
    const ehManutencaoPesada = textoNormalizado.includes("manutencao pesada");
    const ehManutencaoLeve =
      !ehManutencaoPesada &&
      (
        textoNormalizado.includes("manutencao leve") ||
        textoNormalizado.includes("manutencao") ||
        textoNormalizado.includes("oficina")
      );

    if (ehManutencaoPesada || ehManutencaoLeve) {
      const status = ehManutencaoPesada ? "manutencao_pesada" : "manutencao_leve";
      const prazo = extrairPrazoDoTexto(local);

      const parteDescricao = local.split("|")[0] || "";
      const obs = parteDescricao
        .replace(/manutenção\s*pesada\s*[-–]?\s*/i, "")
        .replace(/manutenção\s*leve\s*[-–]?\s*/i, "")
        .replace(/manutencao\s*pesada\s*[-–]?\s*/i, "")
        .replace(/manutencao\s*leve\s*[-–]?\s*/i, "")
        .replace(/oficina\s*[-–]?\s*/i, "")
        .trim();

      return {
        status,
        cliente: "",
        obs,
        prazo,
        contrato: ""
      };
    }
  }

  return {
    status: "locado",
    cliente: local,
    obs: "",
    prazo: null,
    contrato
  };
}

function parseCSVLine(line, delimiter) {
  const result = [];
  let current = "";
  let insideQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    const nextChar = line[i + 1];

    if (char === '"') {
      if (insideQuotes && nextChar === '"') {
        current += '"';
        i++;
      } else {
        insideQuotes = !insideQuotes;
      }
      continue;
    }

    if (char === delimiter && !insideQuotes) {
      result.push(current);
      current = "";
      continue;
    }

    current += char;
  }

  result.push(current);
  return result.map(v => v.trim());
}

function detectarSeparador(headerLine) {
  const commas = (headerLine.match(/,/g) || []).length;
  const semicolons = (headerLine.match(/;/g) || []).length;
  return semicolons > commas ? ";" : ",";
}

function parseCSV(text) {
  const linhas = text
    .replace(/\r/g, "")
    .split("\n")
    .filter(linha => linha.trim() !== "");

  if (!linhas.length) return [];

  const delimiter = detectarSeparador(linhas[0]);
  const headers = parseCSVLine(linhas[0], delimiter).map(h =>
    h.replace(/\uFEFF/g, "").trim().toLowerCase()
  );

  return linhas.slice(1).map(linha => {
    const cols = parseCSVLine(linha, delimiter);
    const row = {};
    headers.forEach((header, index) => {
      row[header] = cols[index] || "";
    });
    return row;
  });
}

function criarAreaFiltros() {
  const painel = document.getElementById("painel");
  if (!painel) return null;

  let barra = document.getElementById("barra-filtros-equipamentos");
  if (barra) return barra;

  barra = document.createElement("div");
  barra.id = "barra-filtros-equipamentos";

  const categorias = document.createElement("div");
  categorias.id = "filtros-categorias";

  const bitolas = document.createElement("div");
  bitolas.id = "filtros-bitola";

  barra.appendChild(categorias);
  barra.appendChild(bitolas);

  painel.parentNode.insertBefore(barra, painel);
  return barra;
}

function ocultarElementosAntigos() {
  const idsAntigos = [
    "btn-total",
    "btn-disponivel",
    "btn-manutencao",
    "btn-locado",
    "taxa-ocupacao",
    "taxa-disponibilidade",
    "cont-total",
    "cont-disponivel",
    "cont-manutencao",
    "cont-locado"
  ];

  idsAntigos.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;

    const bloco =
      el.closest(".indicador") ||
      el.closest(".indicadores") ||
      el.closest(".resumo") ||
      el.closest(".filtros-status") ||
      el.parentElement;

    if (bloco) bloco.style.display = "none";
  });
}

function renderizarFiltrosCategoria() {
  const container = document.getElementById("filtros-categorias");
  if (!container) return;

  const ordem = [
    "TODOS",
    "TRANSFORMADORES",
    "QTA",
    "QTM",
    "LINK",
    "JUMPER",
    "CABO_NEUTRO",
    "PONTA_UNICA",
    "TANQUES",
    "BACIAS"
  ];

  container.innerHTML = "";

  ordem.forEach(categoria => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-filtro";
    btn.textContent = LABELS_CATEGORIA[categoria];
    btn.dataset.categoria = categoria;

    if (categoria === filtroCategoria) {
      btn.classList.add("ativo-total");
    }

    btn.addEventListener("click", () => {
      filtroCategoria = categoria;
      filtroBitola = "TODAS";
      renderizarFiltrosCategoria();
      renderizarFiltrosBitola();
      aplicarFiltros();
    });

    container.appendChild(btn);
  });
}

function renderizarFiltrosBitola() {
  const container = document.getElementById("filtros-bitola");
  if (!container) return;

  container.innerHTML = "";

  if (!CATEGORIAS_COM_BITOLA.includes(filtroCategoria)) {
    container.style.display = "none";
    return;
  }

  container.style.display = "";

  const bitolas = TODOS_ITENS
    .filter(item => item.categoria === filtroCategoria && item.bitola !== null)
    .map(item => item.bitola);

  const bitolasUnicas = [...new Set(bitolas)].sort((a, b) => a - b);

  const btnTodos = document.createElement("button");
  btnTodos.type = "button";
  btnTodos.className = "btn-kva";
  btnTodos.textContent = "Todos";
  if (filtroBitola === "TODAS") btnTodos.classList.add("ativo");
  btnTodos.addEventListener("click", () => {
    filtroBitola = "TODAS";
    renderizarFiltrosBitola();
    aplicarFiltros();
  });
  container.appendChild(btnTodos);

  bitolasUnicas.forEach(bitola => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-kva";
    btn.textContent = `${bitola}mm`;
    btn.dataset.bitola = String(bitola);

    if (String(bitola) === String(filtroBitola)) {
      btn.classList.add("ativo");
    }

    btn.addEventListener("click", () => {
      filtroBitola = String(bitola);
      renderizarFiltrosBitola();
      aplicarFiltros();
    });

    container.appendChild(btn);
  });
}

function aplicarFiltros() {
  document.querySelectorAll(".card[data-categoria]").forEach(card => {
    const categoria = card.getAttribute("data-categoria");
    const bitola = card.getAttribute("data-bitola");

    const passaCategoria =
      filtroCategoria === "TODOS" || categoria === filtroCategoria;

    const precisaFiltrarBitola = CATEGORIAS_COM_BITOLA.includes(filtroCategoria);
    const passaBitola =
      !precisaFiltrarBitola ||
      filtroBitola === "TODAS" ||
      bitola === filtroBitola;

    card.classList.toggle("card-oculto", !(passaCategoria && passaBitola));
  });
}

function atualizarInfoAtualizacao(lastModified) {
  const el = document.getElementById("info-atualizacao");
  if (!el) return;

  el.textContent =
    "Dados atualizados em: " +
    (lastModified
      ? new Date(lastModified).toLocaleString("pt-BR")
      : new Date().toLocaleString("pt-BR"));
}

function montarTopoCard(info) {
  if (info.prazo) {
    return `<div class="prazo-topo ${info.prazo.cor}">${info.prazo.texto}</div>`;
  }

  if (info.contrato) {
    return `<div class="contrato-topo">${info.contrato}</div>`;
  }

  return "";
}

function renderizarCards(mapaStatus) {
  const painel = document.getElementById("painel");
  if (!painel) return;

  painel.innerHTML = "";

  const textosStatus = {
    disponivel: "Disponível",
    locado: "Locado",
    manutencao_leve: "Manutenção Leve",
    manutencao_pesada: "Manutenção Pesada"
  };

  TODOS_ITENS.forEach(item => {
    const info = mapaStatus.get(item.nomeNormalizado) || {
      status: "disponivel",
      cliente: "",
      obs: "",
      prazo: null,
      contrato: ""
    };

    const card = document.createElement("div");
    card.className = `card status-${info.status}`;
    card.setAttribute("data-categoria", item.categoria);
    card.setAttribute("data-bitola", item.bitola !== null ? String(item.bitola) : "");
    card.setAttribute("data-equipamento", item.nomeOriginal);

    card.innerHTML = `
      <div class="card-header">
        <div class="card-titulo">${item.nomeOriginal}</div>
        ${montarTopoCard(info)}
      </div>
      <div class="status-linha">
        <div class="led"></div>
        <span>${textosStatus[info.status]}</span>
      </div>
      ${info.cliente ? `<div class="cliente">${info.cliente}</div>` : ""}
      ${info.obs ? `<div class="obs">${info.obs}</div>` : ""}
    `;

    painel.appendChild(card);
  });

  aplicarFiltros();
}

function carregarDados() {
  fetch(`dados.csv?v=${Date.now()}`, { cache: "no-store" })
    .then(res => {
      atualizarInfoAtualizacao(res.headers.get("Last-Modified"));
      return res.text();
    })
    .then(text => {
      const rows = parseCSV(text);
      const mapaStatus = new Map();

      rows.forEach(row => {
        const equipamentoCsv = row.equipamento || "";
        const localCsv = row.local || "";
        const contratoCsv = row.contrato || "";

        const chave = normalizarEquipamento(equipamentoCsv);
        const itemBase = MAPA_ITENS.get(chave);

        if (!itemBase) return;

        const info = interpretarLocal(localCsv, contratoCsv, itemBase.categoria);
        mapaStatus.set(chave, info);
      });

      renderizarCards(mapaStatus);
    })
    .catch(err => {
      console.error("Erro ao carregar dados.csv:", err);

      const painel = document.getElementById("painel");
      if (painel) {
        painel.innerHTML = `<div class="card status-manutencao_pesada">
          <div class="card-header">
            <div class="card-titulo">ERRO</div>
          </div>
          <div class="status-linha">
            <div class="led"></div>
            <span>Não foi possível carregar o arquivo dados.csv</span>
          </div>
        </div>`;
      }
    });
}

document.addEventListener("DOMContentLoaded", () => {
  ocultarElementosAntigos();
  criarAreaFiltros();
  renderizarFiltrosCategoria();
  renderizarFiltrosBitola();
  carregarDados();
});