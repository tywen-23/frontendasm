document.addEventListener('DOMContentLoaded', () => {
    const recommendationList = document.getElementById('recommendation-list');

    // In a real application, this data would come from multiple sources
    // We are using the 'recipes' data from recipes_data.js
    // Let's assume you also have guides and places
    const mockGuides = [{
        id: 'guide1',
        name: 'Best Street Food in Penang',
        image: 'https://placehold.co/64x64/34D399/ffffff?text=Guide',
        description: 'A tour of the best hawker stalls.'
    }];
    const mockPlaces = [{
        id: 'place1',
        name: 'Old Town White Coffee',
        image: 'https://placehold.co/64x64/F59E0B/ffffff?text=Place',
        description: 'Famous for its authentic coffee.'
    }];

    // Combine all content into one array
    const allContent = [...recipes, ...mockGuides, ...mockPlaces];


    /**
     * Generates and displays random suggestions.
     * @param {number} count - The number of suggestions to display.
     */
    function generateSuggestions(count) {
        // Clear existing suggestions
        recommendationList.innerHTML = '';

        if (allContent.length === 0) {
            recommendationList.innerHTML = '<p class="text-sm text-gray-500">No suggestions available right now.</p>';
            return;
        }

        // Shuffle the array to get random items
        const shuffled = allContent.sort(() => 0.5 - Math.random());

        // Get sub-array of first n elements after shuffling
        let selected = shuffled.slice(0, count);

        // Render the suggestions
        selected.forEach(item => {
            const suggestionLink = document.createElement('a');
            suggestionLink.href = item.url || '#'; // Fallback to '#' if no URL
            suggestionLink.className = 'flex items-center space-x-4 p-2 rounded-lg hover:bg-gray-100 transition';
            
            const suggestionHTML = `
                <img src="${item.image}" alt="${item.name}"
                    class="w-16 h-16 object-cover rounded-md" 
                    onerror="this.src='https://placehold.co/64x64/E2E8F0/4A5568?text=Suggestion'">
                <div>
                    <h4 class="font-bold">${item.name}</h4>
                    <p class="text-gray-600 text-sm">${`A delicious ${item.cuisine} ${item.type}.`}</p>
                </div>
            `;
            suggestionLink.innerHTML = suggestionHTML;
            recommendationList.appendChild(suggestionLink);
        });
    }

    // Generate 3 suggestions when the page loads
    generateSuggestions(3);
});