document.addEventListener('DOMContentLoaded', () => {
    // --- DOM ELEMENT ---
    const recipeContentContainer = document.getElementById('recipe-content');

    // --- GET RECIPE ID FROM URL ---
    // Create a URLSearchParams object from the current window's URL query string
    const urlParams = new URLSearchParams(window.location.search);
    // Get the value of the 'id' parameter
    const recipeId = urlParams.get('id');

    // --- FIND AND RENDER THE RECIPE ---
    if (recipeId) {
        // Find the recipe object in the 'recipes' array that matches the ID from the URL
        const recipe = recipes.find(r => r.id === recipeId);

        if (recipe) {
            // If a matching recipe is found, render its details
            renderRecipeDetails(recipe);
        } else {
            // If no recipe matches the ID, show an error message
            renderError("Sorry, we couldn't find that recipe.");
        }
    } else {
        // If there's no ID in the URL, show an error message
        renderError("No recipe specified.");
    }

    // --- RENDERING FUNCTIONS ---

    /**
     * Populates the page with the details of the found recipe.
     * @param {object} recipe - The recipe object to display.
     */
    function renderRecipeDetails(recipe) {
        // Update the page title to the recipe's name
        document.title = recipe.name;

        // Generate HTML for the ingredients list
        const ingredientsHtml = recipe.ingredients.map(ingredient =>
            `<li class="flex items-start">
                <span class="mr-2 text-yellow-500">✓</span>
                <span>${ingredient}</span>
            </li>`
        ).join('');

        // Generate HTML for the instructions list
        const instructionsHtml = recipe.instructions.map(step =>
            `<li class="flex items-start">
                <div class="flex-shrink-0 bg-yellow-500 text-white rounded-full h-6 w-6 flex items-center justify-center font-bold text-sm mr-3">${step.split('.')[0]}</div>
                <p>${step.substring(step.indexOf('.') + 1).trim()}</p>
            </li>`
        ).join('');

        // Set the final HTML content for the recipe container
        recipeContentContainer.innerHTML = `
            <img class="w-full h-80 object-cover" src="${recipe.image}" alt="${recipe.name}">
            <div class="p-6 md:p-10">
                <h1 class="text-3xl md:text-4xl font-bold text-gray-800">${recipe.name}</h1>
                <div class="flex flex-wrap gap-3 mt-4 text-sm">
                    <span class="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full">${recipe.cuisine}</span>
                    <span class="bg-green-100 text-green-800 px-3 py-1 rounded-full">${recipe.type}</span>
                    <span class="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">⏱ ${recipe.time}</span>
                </div>
                <p class="mt-6 text-gray-600">${recipe.description}</p>

                <div class="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <!-- Ingredients -->
                    <div>
                        <h2 class="text-2xl font-bold text-gray-800 border-b-2 border-yellow-400 pb-2">Ingredients</h2>
                        <ul class="mt-4 space-y-2 text-gray-700">
                            ${ingredientsHtml}
                        </ul>
                    </div>
                    <!-- Instructions -->
                    <div>
                        <h2 class="text-2xl font-bold text-gray-800 border-b-2 border-yellow-400 pb-2">Instructions</h2>
                        <ol class="mt-4 space-y-4 text-gray-700">
                            ${instructionsHtml}
                        </ol>
                    </div>
                </div>

                ${recipe.video ? `
                <div class="mt-10">
                    <h2 class="text-2xl font-bold text-gray-800 mb-4">Tutorial Video</h2>
                        <div class="aspect-w-16 aspect-h-9">
                            <iframe class="w-full h-64 md:h-96 rounded-lg shadow-md"
                                src="${recipe.video}" 
                                title="Recipe Video"
                                frameborder="0" 
                                allowfullscreen>
                            </iframe>
                        </div>
                </div>
                 ` : ''}

                <!-- Return Button -->
                <div class="mt-10 text-center">
                    <button onclick="window.history.back()" 
                        class="px-6 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800">
                        ← Back 
                    </button>
                </div>
            </div>
            </div>
        `;
    }

    /**
     * Displays an error message in the content container.
     * @param {string} message - The error message to show.
     */
    function renderError(message) {
        recipeContentContainer.innerHTML = `
            <div class="p-8 text-center">
                <h1 class="text-2xl font-bold text-red-600">Error</h1>
                <p class="mt-2 text-gray-500">${message}</p>
                <a href="recipes.html" class="mt-6 inline-block bg-yellow-500 text-white py-2 px-4 rounded-md hover:bg-yellow-600">Back to Recipes</a>
            </div>
        `;
    }
});