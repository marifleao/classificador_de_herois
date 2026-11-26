const readline = require("readline");

const INDICE_NOME = 0;
const INDICE_UNIVERSO = 1;
const INDICE_XP = 2;
const INDICE_NIVEL = 3;

const INDICE_XP_MINIMO = 0;
const INDICE_XP_MAXIMO = 1;
const INDICE_NOME_NIVEL = 2;

// Dados de Herói_Universo_XP_Nível.txt
// Cada linha: [nome, universo, xp, nível]
const herois = [
  ["Homem de Ferro", "Marvel", 850, "Ferro"],
  ["Capitão América", "Marvel", 1500, "Bronze"],
  ["Homem-Aranha", "Marvel", 3200, "Prata"],
  ["Thor", "Marvel", 5800, "Ouro"],
  ["Hulk", "Marvel", 7500, "Platina"],
  ["Doutor Estranho", "Marvel", 8500, "Ascendente"],
  ["Thanos", "Marvel", 9500, "Imortal"],
  ["Jean Grey (Fênix)", "Marvel", 12000, "Radiante"],
  ["Batman", "DC", 1800, "Bronze"],
  ["Flash", "DC", 2800, "Prata"],
  ["Mulher-Maravilha", "DC", 6000, "Ouro"],
  ["Aquaman", "DC", 7800, "Platina"],
  ["Superman", "DC", 8800, "Ascendente"],
  ["Darkseid", "DC", 9800, "Imortal"],
  ["Espectro", "DC", 15000, "Radiante"],
  ["Goku", "Dragon Ball", 10500, "Radiante"],
  ["Naruto", "Naruto", 4500, "Prata"],
  ["Luffy", "One Piece", 3800, "Prata"],
  ["Saitama", "One Punch Man", 11000, "Radiante"],
  ["Geralt de Rívia", "The Witcher", 1200, "Bronze"],
];

// Dados de XP_Nível.txt
// Cada linha: [xp mínimo, xp máximo, nível]
const faixasDeXp = [
  [0, 1000, "Ferro"],
  [1001, 2000, "Bronze"],
  [2001, 5000, "Prata"],
  [5001, 7000, "Ouro"],
  [7001, 8000, "Platina"],
  [8001, 9000, "Ascendente"],
  [9001, 10000, "Imortal"],
  [10001, Infinity, "Radiante"],
];

function normalizarTexto(texto) {
  return texto
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function buscarHeroiPorNome(nomeInformado) {
  const nomeBusca = normalizarTexto(nomeInformado);
  let heroiEncontrado = null;

  for (let indice = 0; indice < herois.length; indice++) {
    const nomeHeroi = herois[indice][INDICE_NOME];

    if (normalizarTexto(nomeHeroi) === nomeBusca) {
      heroiEncontrado = herois[indice];
      break;
    }
  }

  return heroiEncontrado;
}

function descobrirNivelPorXp(xp) {
  let nivel = null;

  for (let indice = 0; indice < faixasDeXp.length; indice++) {
    const xpMinimo = faixasDeXp[indice][INDICE_XP_MINIMO];
    const xpMaximo = faixasDeXp[indice][INDICE_XP_MAXIMO];

    if (xp >= xpMinimo && xp <= xpMaximo) {
      nivel = faixasDeXp[indice][INDICE_NOME_NIVEL];
      break;
    }
  }

  return nivel;
}

function listarHeroisDoNivel(nivel) {
  const encontrados = [];

  for (let indice = 0; indice < herois.length; indice++) {
    if (herois[indice][INDICE_NIVEL] === nivel) {
      encontrados.push(herois[indice]);
    }
  }

  return encontrados;
}

function formatarXp(xp) {
  return xp.toLocaleString("pt-BR");
}

function perguntar(interfaceLeitura, texto) {
  return new Promise((resolver) => {
    interfaceLeitura.question(texto, (resposta) => resolver(resposta));
  });
}

async function consultarPorNome(interfaceLeitura) {
  const nome = await perguntar(interfaceLeitura, "\nDigite o nome do herói: ");

  if (nome.trim() === "") {
    console.log("Informe um nome para continuar.");
    return;
  }

  const heroi = buscarHeroiPorNome(nome);

  if (heroi === null) {
    console.log(`Nenhum herói encontrado com o nome "${nome.trim()}".`);
    return;
  }

  const nomeHeroi = heroi[INDICE_NOME];
  const universo = heroi[INDICE_UNIVERSO];
  const nivel = heroi[INDICE_NIVEL];

  console.log(
    `O Herói de nome **${nomeHeroi}** do universo **${universo}** está no nível de **${nivel}**`
  );
}

async function consultarPorXp(interfaceLeitura) {
  const entrada = await perguntar(interfaceLeitura, "\nDigite o valor de XP: ");
  const xpTexto = entrada.trim().replace(/\./g, "").replace(",", ".");
  const xp = Number(xpTexto);
  const xpValido = entrada.trim() !== "" && !Number.isNaN(xp) && xp >= 0;

  if (!xpValido) {
    console.log("Informe um valor de XP válido (número maior ou igual a zero).");
    return;
  }

  const nivel = descobrirNivelPorXp(xp);

  if (nivel === null) {
    console.log("Não foi possível classificar esse valor de XP.");
    return;
  }

  console.log(`O XP ${formatarXp(xp)} corresponde ao nível **${nivel}**.`);

  const heroisDoNivel = listarHeroisDoNivel(nivel);
  const quantidade = heroisDoNivel.length;

  if (quantidade === 0) {
    console.log("Nenhum herói cadastrado está nesse nível.");
    return;
  }

  console.log(`Heróis neste nível (${quantidade}):`);

  for (let indice = 0; indice < quantidade; indice++) {
    const nome = heroisDoNivel[indice][INDICE_NOME];
    const universo = heroisDoNivel[indice][INDICE_UNIVERSO];
    const xpHeroi = heroisDoNivel[indice][INDICE_XP];

    console.log(`- ${nome} (${universo}) — XP ${formatarXp(xpHeroi)}`);
  }
}

async function iniciar() {
  const interfaceLeitura = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  let continuar = true;

  while (continuar) {
    console.log("\n=== Classificador de Heróis ===");
    console.log("1 - Consultar herói pelo nome");
    console.log("2 - Classificar um valor de XP");
    console.log("0 - Sair");

    const opcao = (await perguntar(interfaceLeitura, "Escolha uma opção: ")).trim();

    if (opcao === "1") {
      await consultarPorNome(interfaceLeitura);
    } else if (opcao === "2") {
      await consultarPorXp(interfaceLeitura);
    } else if (opcao === "0") {
      continuar = false;
      console.log("Até a próxima!");
    } else {
      console.log("Opção inválida. Escolha 1, 2 ou 0.");
    }
  }

  interfaceLeitura.close();
}

iniciar();
