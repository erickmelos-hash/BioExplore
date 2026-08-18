// fetch('https://api.gbif.org/v1/species/match')

async function buscarAnimal() {
    const resposta = await fetch("https://api.gbif.org/v1/species/match?name=Amazona%20aestiva"); 
    const dados = await resposta.json();
    
    console.log(dados);
}

buscarAnimal()