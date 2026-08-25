// crud.js

// saveAnimal(animal)
// getAnimals()
// editAnimal(id, animal)
// deleteAnimal(id)
//         ↓
//      Firebase

import { database } from "./fbConfig.js";
import { 
    ref,
    push,
    get,
    set,
    child,
    update,
    remove
 } from "https://www.gstatic.com/firebasejs/12.18.0/firebase-database.js";

 const animalsRef = ref(database, "animals");

 // Salvar - grava e espera a conclusão
 export async function saveAnimal(animal) {
    const newItemRef = push(animalsRef);
    await set(newItemRef, animal);
    return newItemRef.key;
 }

 // Buscar todos - espera snapshot e retorna os dados
 export async function getAnimals() {
    const snapshot = await get(animalsRef);
    return snapshot.exists() ? snapshot.val() : {};    
 }

 // Editar - atualiza campos e espera conclusão
 export async function editAnimal(id, animal) {
    const itemRef = child(animalsRef, id);
    await update(itemRef, animal)
 }

 // Deletar - remove o nó e espera a conclusão
export async function deleteAnimal(id) {
    const itemRef = child(animalsRef, id);

    await remove(itemRef);
}



// Resumo das principais funções do SDK modular do Firebase Realtime Database:

// ref(database, path?)
// Cria um ponteiro (Reference) para um nó do banco de dados, na raiz ou em um caminho específico.

// push(ref)
// Gera um novo filho com chave única de forma automática e retorna um Reference a esse nó.

// set(ref, value)
// Grava ou substitui completamente o valor do nó apontado por ref com o objeto fornecido.

// get(ref)
// Lê os dados de ref uma única vez e retorna uma Promise que resolve num DataSnapshot.

// child(ref, childPath)
// Cria um Reference para um filho de ref, sem precisar concatenar strings manualmente.

// update(ref, values)
// Atualiza somente as propriedades indicadas em values, preservando os demais dados do nó.

// remove(ref)
// Exclui completamente o nó referenciado (e todos os seus filhos).
