// Gera escudos.sql com um UPDATE por time, usando a API da Wikipedia (pt).
// Uso: node gerar-escudos.mjs   (Node 18+)
import { writeFileSync } from "node:fs";

// nome no seu banco -> termo de busca na Wikipedia
const TEAMS = {
  "Athletico Paranaense": "Club Athletico Paranaense",
  "Flamengo": "Clube de Regatas do Flamengo",
  "Cuiabá": "Cuiabá Esporte Clube",
  "Red Bull Bragantino": "Red Bull Bragantino",
  "Goiás": "Goiás Esporte Clube",
  "Santos": "Santos Futebol Clube",
  "Palmeiras": "Sociedade Esportiva Palmeiras",
  "Athletic Club": "Athletic Club Minas Gerais",
  "Ceará": "Ceará Sporting Club",
  "Remo": "Clube do Remo",
  "Juventude": "Esporte Clube Juventude",
  "Grêmio": "Grêmio Foot-Ball Porto Alegrense",
  "Vasco da Gama": "Club de Regatas Vasco da Gama",
  "Sport Recife": "Sport Club do Recife",
  "São Paulo": "São Paulo Futebol Clube",
  "Vitória": "Esporte Clube Vitória",
  "São Bernardo": "São Bernardo Futebol Clube",
  "Atlético Goianiense": "Atlético Clube Goianiense",
  "Coritiba": "Coritiba Foot Ball Club",
  "Vila Nova": "Vila Nova Futebol Clube",
  "Ponte Preta": "Associação Atlética Ponte Preta",
  "CRB": "Clube de Regatas Brasil",
  "Mirassol": "Mirassol Futebol Clube",
  "América Mineiro": "América Futebol Clube Minas Gerais",
  "Botafogo": "Botafogo de Futebol e Regatas",
  "Operário-PR": "Operário Ferroviário Esporte Clube",
  "Sampaio Corrêa": "Sampaio Corrêa Futebol Clube",
  "Avaí": "Avaí Futebol Clube",
  "Volta Redonda": "Volta Redonda Futebol Clube",
  "Botafogo-SP": "Botafogo Futebol Clube Ribeirão Preto",
  "Fluminense": "Fluminense Football Club",
  "Novorizontino": "Grêmio Novorizontino",
  "Corinthians": "Sport Club Corinthians Paulista",
  "Fortaleza": "Fortaleza Esporte Clube",
  "Bahia": "Esporte Clube Bahia",
  "Chapecoense": "Associação Chapecoense de Futebol",
  "Cruzeiro": "Cruzeiro Esporte Clube",
  "Criciúma": "Criciúma Esporte Clube",
  "Atlético Mineiro": "Clube Atlético Mineiro",
  "Internacional": "Sport Club Internacional",
};

const API = "https://pt.wikipedia.org/w/api.php";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function buscar(termo) {
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    generator: "search",
    gsrsearch: termo,
    gsrlimit: "3",
    prop: "pageimages",
    piprop: "thumbnail",
    pithumbsize: "1000",
  });
  const res = await fetch(`${API}?${params}`, {
    headers: { "User-Agent": "escudos-tcc/1.0 (projeto academico)" },
  });
  const data = await res.json();
  const paginas = Object.values(data.query?.pages ?? {}).sort(
    (a, b) => (a.index ?? 99) - (b.index ?? 99)
  );
  const achada = paginas.find((p) => p.thumbnail?.source);
  return achada
    ? { titulo: achada.title, url: achada.thumbnail.source }
    : null;
}

const linhas = [];
const faltando = [];

for (const [nome, termo] of Object.entries(TEAMS)) {
  try {
    const r = await buscar(termo);
    if (r) {
      console.log(`${nome.padEnd(22)} ${r.titulo.padEnd(45)} ${r.url}`);
      linhas.push(
        `UPDATE teams SET shield = '${r.url}' WHERE name = '${nome.replace(/'/g, "''")}';`
      );
    } else {
      faltando.push(nome);
    }
  } catch (e) {
    console.log(`erro em ${nome}: ${e.message}`);
    faltando.push(nome);
  }
  await sleep(300);
}

writeFileSync("escudos.sql", linhas.join("\n") + "\n", "utf-8");
console.log(`\n${linhas.length} UPDATEs gravados em escudos.sql`);
if (faltando.length) console.log("Sem imagem encontrada:", faltando.join(", "));
console.log("Confira a coluna da página encontrada antes de rodar no Neon.");