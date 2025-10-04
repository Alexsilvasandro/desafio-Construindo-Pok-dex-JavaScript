const pokemonList = document.getElementById("pokemonList");
const loadMoreButton = document.getElementById("loadMoreButton");

const maxRecords = 151;
const limit = 10;
let offset = 0;

function convertPokemonToLi(pokemon) {
  return `
    <li class="pokemon ${pokemon.type}" onclick="showPokemonDetails('${
    pokemon.name
  }')">
        <span class="number">#${pokemon.number}</span>
        <span class="name">${pokemon.name}</span>
        <div class="detail">
            <ol class="types">
                ${pokemon.types
                  .map((type) => `<li class="type ${type}">${type}</li>`)
                  .join("")}
            </ol>
            <img src="${pokemon.photo}" alt="${pokemon.name}">
        </div>
    </li>
  `;
}

function loadPokemonItens(offset, limit) {
  pokeApi.getPokemons(offset, limit).then((pokemons = []) => {
    const newHtml = pokemons.map(convertPokemonToLi).join("");
    pokemonList.innerHTML += newHtml;
  });
}

loadPokemonItens(offset, limit);

loadMoreButton.addEventListener("click", () => {
  offset += limit;
  const qtdRecordsWithNexPage = offset + limit;

  if (qtdRecordsWithNexPage >= maxRecords) {
    const newLimit = maxRecords - offset;
    loadPokemonItens(offset, newLimit);

    loadMoreButton.parentElement.removeChild(loadMoreButton);
  } else {
    loadPokemonItens(offset, limit);
  }
});
// ===== Modal de Detalhes =====
const modal = document.getElementById("pokemonModal");
const closeModal = document.getElementById("closeModal");
const pokemonDetailsContainer = document.getElementById("pokemonDetails");

// Função para abrir o modal e mostrar detalhes
async function showPokemonDetails(name) {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
  const data = await response.json();

  const types = data.types.map((t) => t.type.name).join(", ");
  const stats = data.stats
    .map(
      (stat) =>
        `<li><span>${stat.stat.name.toUpperCase()}:</span> ${
          stat.base_stat
        }</li>`
    )
    .join("");

  const abilities = data.abilities.map((a) => a.ability.name).join(", ");

  pokemonDetailsContainer.innerHTML = `
    <img src="${data.sprites.other["official-artwork"].front_default}" alt="${
    data.name
  }">
    <h2>${data.name}</h2>
    <p><strong>Tipos:</strong> ${types}</p>
    <p><strong>Habilidades:</strong> ${abilities}</p>
    <ul class="stats">
      ${stats}
    </ul>
    <p><strong>Altura:</strong> ${(data.height / 10).toFixed(1)} m</p>
    <p><strong>Peso:</strong> ${(data.weight / 10).toFixed(1)} kg</p>
  `;
  modal.style.display = "block";
}

// Fecha o modal
closeModal.addEventListener("click", () => (modal.style.display = "none"));
window.addEventListener("click", (e) => {
  if (e.target == modal) modal.style.display = "none";
});
