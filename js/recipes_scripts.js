const cuisineFilter = document.getElementById('cuisine');
const typeFilter = document.getElementById('type');
const timeFilter = document.getElementById('cooking_time');
const sortByFilter = document.getElementById('sort_by');
const recipeGrid = document.getElementById('recipe-grid');

function getFavorites() {
  return JSON.parse(localStorage.getItem('favorites')) || [];
}

function saveFavorites(favorites) {
  localStorage.setItem('favorites', JSON.stringify(favorites));
}

function toggleFavorite(recipeId) {
  let favorites = getFavorites();
  // Check if the recipe is already favorited by looking for its ID
  const favoriteIndex = favorites.findIndex(item => item.id === recipeId);

  if (favoriteIndex > -1) {
    // If it exists, remove it from the array
    favorites.splice(favoriteIndex, 1);
  } else {
    // If it doesn't exist, find the full recipe object from the main 'recipes' list
    const recipeToAdd = recipes.find(recipe => recipe.id === recipeId);
    if (recipeToAdd) {
      // Add the full recipe object to the favorites array
      favorites.push(recipeToAdd);
    }
  }

  saveFavorites(favorites);
  updateFavoriteButtons();
}

function updateFavoriteButtons() {
  const favorites = getFavorites();

  document.querySelectorAll('.favorite-btn').forEach(button => {
    const recipeId = button.getAttribute('data-id');  // get from dataset
    const isFavorited = favorites.some(item => item.id === recipeId);

    if (isFavorited) {
      // Use fill-current and text-red-500 for a solid heart
      button.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd" />
                </svg>
            `;
      button.classList.add('text-red-500');
      button.classList.remove('text-gray-400');
    } else {
      // Use stroke for an outline heart
      button.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
            `;
      button.classList.add('text-gray-400');
      button.classList.remove('text-red-400');
    }
  });
}

// Recipe Rendering
function renderRecipes(filteredRecipes) {
  recipeGrid.innerHTML = '';

  filteredRecipes.forEach(recipe => {
    const recipeCard = document.createElement('div');
    recipeCard.className =
      'bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300 relative';

    recipeCard.setAttribute('data-id', recipe.id);
    recipeCard.setAttribute('data-cuisine', recipe.cuisine);
    recipeCard.setAttribute('data-type', recipe.type);
    recipeCard.setAttribute('data-time', recipe.time);

    recipeCard.innerHTML = `
      <button class="favorite-btn text-gray-400 hover:text-red-400 absolute top-4 right-4 z-10" 
            data-id="${recipe.id}" 
            onclick="toggleFavorite('${recipe.id}')">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </button>
      <div class="p-6 pt-10">
        <div class="flex justify-center mb-4">
          <img class="h-40 w-40 rounded-full object-cover" src="${recipe.image}" alt="${recipe.name}">
        </div>
        <h3 class="text-xl font-semibold text-gray-800 text-center">${recipe.name}</h3>
        <div class="flex flex-wrap justify-center gap-2 mt-3">
          <span class="flex items-center gap-1 bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">
            ${recipe.cuisine === 'Malay' ? '🍚 Malay' : recipe.cuisine === 'Indian' ? '🍛 Indian' : '🥢 Chinese'}
          </span>
          <span class="flex items-center gap-1 bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
            ${recipe.type === 'Food' ? '🥘 Food' : recipe.type === 'Dessert' ? '🍨 Dessert' : recipe.type === 'Snack'?'🥨 Snack':'🥤 Drink'}
          </span>
          <span class="flex items-center gap-1 bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
            ⏱ ${recipe.time}
          </span>
        </div>
        <div class="mt-4 flex justify-between items-center text-gray-600">
          <div class="flex items-center gap-6 text-sm text-gray-600">
          <div class="flex items-center gap-1">
            🎯 <span class="font-medium">${recipe.level}</span>
            </div>
            <div class="flex items-center gap-1">
              🔥 <span class="font-medium">${recipe.popularity}</span>
            </div>
            <div class="flex items-center">
              ${'★'.repeat(recipe.rating)}<span class="text-gray-300">${'★'.repeat(5 - recipe.rating)}</span>
            </div>
          </div>
        </div>
        <a href="${recipe.url}" class="mt-6 block w-full text-center bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 font-semibold">View Full Recipe</a>
      </div>
    `;

    recipeGrid.appendChild(recipeCard);
  });

  updateFavoriteButtons();
}

function applyFiltersAndSort() {
  const selectedCuisine = cuisineFilter.value;
  const selectedType = typeFilter.value;
  const selectedTime = timeFilter.value;
  const sortBy = sortByFilter.value;

  let filteredRecipes = recipes.filter(recipe => {
    const matchesCuisine = selectedCuisine === 'All' || recipe.cuisine === selectedCuisine;
    const matchesType = selectedType === 'All' || recipe.type === selectedType;
    const matchesTime = selectedTime === 'Any' || recipe.time === selectedTime;
    return matchesCuisine && matchesType && matchesTime;
  });

  if (sortBy === 'popularity') {
    filteredRecipes.sort((a, b) => b.popularity - a.popularity);
  } else if (sortBy === 'rating') {
    filteredRecipes.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'level') {
  const levelOrder = { "Easy": 1, "Medium": 2, "Hard": 3 };
  filteredRecipes.sort((a, b) => levelOrder[a.level] - levelOrder[b.level]);
}

  renderRecipes(filteredRecipes);
}

document.getElementById('applyFilters').addEventListener('click', applyFiltersAndSort);

// Listen for changes in localStorage from other tabs
window.addEventListener('storage', (event) => {
  if (event.key === 'favorites') {
    console.log('Favorites updated in another tab. Reloading buttons.');
    updateFavoriteButtons();
  }
});

// Initial render when the page loads
document.addEventListener('DOMContentLoaded', () => {
  applyFiltersAndSort();
});