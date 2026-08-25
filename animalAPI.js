// animalApi.js

// searchAnimal(name)
//         ↓
//      animal

const GBIF_MATCH_URL = "https://api.gbif.org/v1/species/match";

// Busca informações taxonômicas de um animal pelo nome usando o GBIF.
/**
@param {string} // name
@returns {Promise<object>} // dados taxonômicos
@throws {Error} // se o animal não for reconhecido
*/ 

export async function fetchAnimalInfo(name) {
  const url = `${GBIF_MATCH_URL}?name=${encodeURIComponent(name)}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Falha ao consultar a API de espécies.");
  }

  const data = await response.json();

  // a API sempre responde 200 — quem indica "não achou" é o matchType
  if (!data.usageKey || data.matchType === "NONE") {
    throw new Error("Animal não encontrado.");
  }

  if (data.kingdom !== "Animalia" || !["SPECIES", "SUBSPECIES"].includes(data.rank)) {
    throw new Error("Pesquise uma espécie animal, de preferência pelo nome científico.");
  }

  return data;
}
