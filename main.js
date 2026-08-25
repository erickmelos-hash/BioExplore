import { fetchAnimalInfo } from "./animalAPI.js";
import { fetchAnimalImage } from "./animalImageAPI.js";
import { saveAnimal, getAnimals, editAnimal, deleteAnimal } from "./crud.js";
import { renderAnimalBox, showError } from "./UI.js";

const form = document.getElementById("busca-form");
const input = document.getElementById("animal-input");

async function carregarHistorico() {
  const animais = await getAnimals();
  Object.entries(animais)
    .reverse() // mais recentes primeiro
    .forEach(([id, animalData]) => {
      renderAnimalBox(id, animalData, { onEdit: editarNome, onDelete: excluirAnimal });
    });
}

async function buscarAnimal(nome) {
  const info = await fetchAnimalInfo(nome); // lança erro se não encontrar
  const image = await fetchAnimalImage({ canonicalName: info.canonicalName, usageKey: info.usageKey });

  const animalData = {
    searchName: nome,
    imageUrl: image?.imageUrl || null,
    imageSource: image?.imageSource || null,
    imageCredit: image?.imageCredit || null,
    imageCreditUrl: image?.imageCreditUrl || null,
    scientificName: info.scientificName,
    canonicalName: info.canonicalName,
    kingdom: info.kingdom,
    phylum: info.phylum,
    class: info.class,
    order: info.order,
    family: info.family,
    genus: info.genus,
    species: info.species,
    usageKey: info.usageKey
  };

  const id = await saveAnimal(animalData);
  renderAnimalBox(id, animalData, { onEdit: editarNome, onDelete: excluirAnimal });
}

async function editarNome(id, novoNome) {
  await editAnimal(id, { searchName: novoNome });
}

async function excluirAnimal(id) {
  await deleteAnimal(id);
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const nome = input.value.trim();
  if (!nome) return;

  try {
    await buscarAnimal(nome);
    input.value = "";
  } catch (error) {
    showError(error.message || "Erro ao buscar animal.");
  }
});

carregarHistorico();
