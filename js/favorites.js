// --- DOM ELEMENTS ---
const favoritesListContainer = document.getElementById('favorites-list');
const sortDropdown = document.getElementById('sort-by');

// --- DATA FUNCTIONS ---

function getFavorites() {
    return JSON.parse(localStorage.getItem('favorites')) || [];
}

function saveFavorites(favorites) {
    // The data must be converted to a JSON string to be stored in localStorage.
    localStorage.setItem('favorites', JSON.stringify(favorites));
}


function removeFavorite(recipeId) {
    event.stopPropagation(); // Prevent the click from navigating
    let favorites = getFavorites();
    // Filter the array, keeping only the items that DO NOT match the given ID.
    const updatedFavorites = favorites.filter(item => item.id !== recipeId);
    saveFavorites(updatedFavorites);
    // Re-render the list to show the change immediately.
    renderFavorites();
}


// --- RENDERING FUNCTIONS ---


function renderFavorites(itemsToRender = null) {
    // If no specific list is provided, get all favorites.
    const favorites = itemsToRender === null ? getFavorites() : itemsToRender;
    const validFavorites = favorites.filter(item => item && item.id && item.name);
    // Clear the current list to prevent duplicates.
    favoritesListContainer.innerHTML = '';

    // If there are no favorites, display a message to the user.
    if (validFavorites.length === 0) {
        favoritesListContainer.innerHTML =
            '<p class="text-center text-gray-500 py-12">You haven\'t added any favorites yet. Start exploring!</p>';
        return;
    }

    // Loop through each favorite item and create its HTML card.
    validFavorites.forEach(item => {

        let itemType = "Unknown";
        let typeIcon = "";

        if (item.cuisine) {
            itemType = "Recipe";
            typeIcon = `<div class="flex items-center space-x-1 text-orange-500" title="Recipe">
                        <i class="fas fa-utensils"></i>
                    </div>`;
        } else if (item.steps) {
            itemType = "Guide";
            typeIcon = `<div class="flex items-center space-x-1 text-blue-500" title="Guide">
                        <i class="fas fa-book-open"></i>
                    </div>`;
        } else if (item.location) {
            itemType = "Place";
            typeIcon = `<div class="flex items-center space-x-1 text-green-500" title="Place">
                        <i class="fas fa-map-marker-alt"></i>
                    </div>`;
        }

        const favoriteCard = document.createElement('div');
        favoriteCard.className = 'flex items-start space-x-4 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition relative cursor-pointer';
        favoriteCard.setAttribute('onclick', `window.location.href='${item.url}'`);


        favoriteCard.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="w-24 h-24 object-cover rounded-md flex-shrink-0" onerror="this.src='https://placehold.co/100x100/E2E8F0/4A5568?text=No+Img'">
            <div class="flex-grow">
                <h3 class="font-bold text-lg">${item.name}</h3>
                <p class="text-gray-600 text-sm mt-1">A delicious ${item.cuisine} ${item.type}.</p> <!-- Example description -->
                <div class="flex items-center space-x-4 mt-3 text-gray-500">
                    <button class="flex items-center space-x-1 hover:text-red-500" title="Favorited">
                        <i class="fas fa-heart text-red-500"></i>
                        <span>${item.popularity || 0}</span>
                    </button>
                    <button class="hover:text-blue-500" title="Share">
                        <i class="fas fa-share-alt"></i>
                    </button>
                    ${typeIcon}
                </div>
            </div>
            <button class="absolute top-3 right-3 text-gray-400 hover:text-red-600" title="Remove Favorite" onclick="removeFavorite('${item.id}')">
                <i class="fas fa-times-circle text-xl"></i>
            </button>
        `;
        favoritesListContainer.appendChild(favoriteCard);
    });
}

// --- EVENT LISTENERS ---


function handleSort() {
    const selectedCategory = sortDropdown.value;
    const allFavorites = getFavorites();

    if (selectedCategory === 'All') {
        renderFavorites(allFavorites); // Show all items
    } else {
        // Filter items based on the selected category.
        // This logic assumes a 'type' property on the favorite object.
        const filteredFavorites = allFavorites.filter(item => {
            // For now, we only have recipes. This can be expanded later.
            if (selectedCategory === 'Recipes') {
                return true; // All our current items are recipes
            }
            // Add more 'else if' conditions here for Guides, Places, etc.
            return false;
        });
        renderFavorites(filteredFavorites);
    }
}


// --- INITIALIZATION ---

sortDropdown.addEventListener('change', handleSort);

// Listen for changes in localStorage from other tabs to keep the page in sync
window.addEventListener('storage', (event) => {
    if (event.key === 'favorites') {
        console.log('Favorites updated in another tab. Reloading list.');
        renderFavorites();
    }
});


document.addEventListener('DOMContentLoaded', () => {
    renderFavorites();
});
