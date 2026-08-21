const GBIF_SPECIES_URL = "https://api.gbif.org/v1/species";

/**
 * @param {number} usageKey
 * @returns {promise<string|null>} URL da imagem ou null se não houver
 */

export async function fetchAnimalImage(usageKey) {
    const url = `${GBIF_SPECIES_URL}/${usageKey}/media`;
    const response = await fetch(url);

    if (!response.ok) return null;

    const data = await response.json();

    if (!data.results || data.results.length === 0) return null

    return data.results[0].identifier;
}