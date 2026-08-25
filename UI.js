const container = document.getElementById("animals-container");

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#039;", "\"": "&quot;"
  })[character]);
}

function createImageMarkup(animalData) {
  if (!animalData.imageUrl) {
    return `<div class="animal-img animal-img--indisponivel" role="img" aria-label="Imagem indisponível">Imagem não disponível</div>`;
  }

  const credit = animalData.imageCredit
    ? `<a class="image-credit" href="${escapeHtml(animalData.imageCreditUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(animalData.imageSource)} · ${escapeHtml(animalData.imageCredit)}</a>`
    : "";

  return `<div class="animal-image-wrapper"><img class="animal-img" src="${escapeHtml(animalData.imageUrl)}" alt="${escapeHtml(animalData.canonicalName)}" />${credit}</div>`;
}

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
    ${createImageMarkup(animalData)}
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

  box.querySelector(".animal-img:not(.animal-img--indisponivel)")?.addEventListener("error", (event) => {
    const wrapper = event.currentTarget.closest(".animal-image-wrapper");
    if (wrapper) wrapper.outerHTML = createImageMarkup({});
  });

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
