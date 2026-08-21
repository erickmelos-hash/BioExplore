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

async function buscarAnimal() {
    const resposta = await fetch("https://api.gbif.org/v1/species/match?name=Amazona%20aestiva"); 
    const dados = await resposta.json();
    
    console.log(dados);
}

buscarAnimal()