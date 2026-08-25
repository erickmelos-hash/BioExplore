const WIKIDATA_API = "https://www.wikidata.org/w/api.php";
const COMMONS_API = "https://commons.wikimedia.org/w/api.php";
const GBIF_OCCURRENCE_URL = "https://api.gbif.org/v1/occurrence/search";
const OPEN_GBIF_LICENSES = new Set(["CC0_1_0", "CC_BY_4_0", "CC_BY_SA_4_0", "CC_BY_3_0", "CC_BY_SA_3_0"]);

function stripHtml(value = "") {
  return value.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error("Falha ao buscar imagem.");
  return response.json();
}

async function fetchWikimediaImage(scientificName) {
  const searchUrl = new URL(WIKIDATA_API);
  searchUrl.search = new URLSearchParams({ action: "wbsearchentities", search: scientificName, language: "en", uselang: "en", type: "item", limit: "8", format: "json", origin: "*" });
  const searchData = await fetchJson(searchUrl);
  const exactName = scientificName.toLocaleLowerCase();
  const entity = searchData.search?.find((item) => item.label?.toLocaleLowerCase() === exactName)
    || searchData.search?.find((item) => /species|animal|mammal|bird|fish|reptile|amphibian|insect/i.test(item.description || ""));
  if (!entity) return null;

  const entityUrl = new URL(WIKIDATA_API);
  entityUrl.search = new URLSearchParams({ action: "wbgetentities", ids: entity.id, props: "claims", format: "json", origin: "*" });
  const entityData = await fetchJson(entityUrl);
  const fileName = entityData.entities?.[entity.id]?.claims?.P18?.[0]?.mainsnak?.datavalue?.value;
  if (!fileName) return null;

  const commonsUrl = new URL(COMMONS_API);
  commonsUrl.search = new URLSearchParams({ action: "query", prop: "imageinfo", titles: `File:${fileName}`, iiprop: "url|extmetadata", iiurlwidth: "800", format: "json", origin: "*" });
  const commonsData = await fetchJson(commonsUrl);
  const page = Object.values(commonsData.query?.pages || {})[0];
  const imageInfo = page?.imageinfo?.[0];
  if (!imageInfo?.thumburl && !imageInfo?.url) return null;

  const metadata = imageInfo.extmetadata || {};
  const author = stripHtml(metadata.Artist?.value || metadata.Credit?.value || "");
  const license = stripHtml(metadata.LicenseShortName?.value || "Ver licença");
  return {
    imageUrl: imageInfo.thumburl || imageInfo.url,
    imageSource: "Wikimedia Commons",
    imageCredit: author ? `${author} · ${license}` : license,
    imageCreditUrl: imageInfo.descriptionurl || `https://www.wikidata.org/wiki/${entity.id}`
  };
}

async function fetchGbifOccurrenceImage(usageKey) {
  const url = new URL(GBIF_OCCURRENCE_URL);
  url.search = new URLSearchParams({ taxonKey: usageKey, mediaType: "StillImage", basisOfRecord: "HUMAN_OBSERVATION", limit: "50" });
  const data = await fetchJson(url);
  const occurrence = data.results?.find((item) => OPEN_GBIF_LICENSES.has(item.license) && item.media?.some((media) => media.identifier && media.type === "StillImage"));
  const media = occurrence?.media?.find((item) => item.identifier && item.type === "StillImage");
  if (!media) return null;

  return {
    imageUrl: media.identifier,
    imageSource: "GBIF — observação de campo",
    imageCredit: occurrence.recordedBy || occurrence.publisher || occurrence.license,
    imageCreditUrl: `https://www.gbif.org/occurrence/${occurrence.key}`
  };
}

/** Busca imagem representativa no Wikimedia e usa observação aberta do GBIF como fallback. */
export async function fetchAnimalImage({ canonicalName, usageKey }) {
  try {
    const wikimediaImage = await fetchWikimediaImage(canonicalName);
    if (wikimediaImage) return wikimediaImage;
  } catch (error) {
    console.warn("Imagem do Wikimedia Commons indisponível.", error);
  }

  try {
    return await fetchGbifOccurrenceImage(usageKey);
  } catch (error) {
    console.warn("Imagem de ocorrência do GBIF indisponível.", error);
    return null;
  }
}
