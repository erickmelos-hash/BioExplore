const container = document.getElementById("animals-container");

/**
 * @param {string}
 * @param {object}
 * @param {object}
 */

export function renderAnimalBox(id, animalData, { onEdit, onDelete }) {
  const box = document.createElement("div");
  box.className = "animal-box";
  box.dataset.id = id;

  box.innerHTML = `
    <img class="animal-img" src="${animalData.imageUrl || ""}" alt="${animalData.canonicalName || ""}" />
    <div class="animal-info">
      <h3 class="animal-nome-usuario">${animalData.searchName}</h3>
      <p><strong>Nome científico:</strong> ${animalData.scientificName}</p>
      <p><strong>Classe:</strong> ${animalData.class || "-"}</p>
      <p><strong>Ordem:</strong> ${animalData.order || "-"}</p>
      <p><strong>Família:</strong> ${animalData.family || "-"}</p>
      <p><strong>Reino:</strong> ${animalData.kingdom || "-"}</p>
    </div>
    <div class="animal-actions">
      <button class="btn-editar">Editar</button>
      <button class="btn-deletar">Excluir</button>
    </div>
  `;

  box.querySelector(".btn-editar").addEventListener("click", () => {
    const novoNome = prompt("Editar nome pesquisado:", animalData.searchName);
    if (novoNome && novoNome.trim() !== "") {
      box.querySelector(".animal-nome-usuario").textContent = novoNome;
      onEdit(id, novoNome.trim());
    }
  });

  box.querySelector(".btn-deletar").addEventListener("click", () => {
    box.remove();
    onDelete(id);
  });

  container.prepend(box); // mais recente no topo
}

/** Mostra uma mensagem de erro temporária. */
export function showError(message) {
  const erro = document.getElementById("erro-msg");
  erro.textContent = message;
  erro.classList.remove("hidden");
  setTimeout(() => erro.classList.add("hidden"), 3000);
}
