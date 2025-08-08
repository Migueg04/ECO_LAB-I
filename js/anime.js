const container = document.getElementById("card-container");

const showStatusMessage = (message, isError = false) => {
    const statusDiv = document.getElementById("status-message");
    if (statusDiv) {
        statusDiv.textContent = message;
        statusDiv.style.color = isError ? "red" : "#333";
    }
};

const clearStatusMessage = () => {
    const statusDiv = document.getElementById("status-message");
    if (statusDiv) {
        statusDiv.textContent = "";
    }
};

let allAnimeData = [];

const renderAnimeFilters = () => {
    const animeFilters = `
        <div id="filters" class="filters">
            <input type="text" id="name-filter" placeholder="Filtrar por nombre..." />
            <select id="type-filter">
                <option value="">Todos los tipos</option>
                <option value="TV">TV</option>
                <option value="Movie">Movie</option>
            </select>
            <input type="number" id="limit-filter" min="1" max="25" value="10" />
            <button id="search-btn">Buscar</button>
        </div>
        <div id="anime-container"></div>
    `;
    container.innerHTML = animeFilters;
};

const renderAnime = (animeList) => {
    const animeHTML = animeList.map(anime => `
        <div class="anime-card">
            <p><strong>Nombre:</strong> ${anime.title}</p>
            <p><strong>Tipo:</strong> ${anime.type}</p>
            <p><strong>Nombre en Japonés:</strong> ${anime.title_japanese}</p>
            <img src="${anime.images.jpg.image_url}" alt="${anime.title}" />
        </div>
    `).join('');

    const cardsContainer = document.getElementById("anime-container");
    cardsContainer.innerHTML = animeHTML || "<p>No se encontraron resultados.</p>";
};

const fetchAnimeFromAPI = async (searchQuery = "", limit = 5) => {
    try {
        showStatusMessage("Buscando...");
        const url = `https://api.jikan.moe/v4/anime?q=${searchQuery}&limit=${limit}`;
        const response = await fetch(url);
        if (!response.ok) throw new Error("Error al buscar");

        const data = await response.json();
        return data.data;
    } catch (error) {
        console.error(error);
        showStatusMessage("Error al buscar en la API.", true);
        return [];
    } 
};

const applyFilters = async () => {
    const nameValue = document.getElementById("name-filter").value.toLowerCase();
    const typeValue = document.getElementById("type-filter").value;
    const limitValue = parseInt(document.getElementById("limit-filter").value) || 10;

    // Buscar localmente primero
    let filtered = allAnimeData.filter(anime => {
        const matchName = anime.title.toLowerCase().includes(nameValue);
        const matchType = typeValue === "" || anime.type === typeValue;
        return matchName && matchType;
    });

    // Si no hay resultados, busca externamente
    if (filtered.length === 0 && nameValue !== "") {
        console.log("se esta buscando externamente");
        
        const externalResults = await fetchAnimeFromAPI(nameValue, limitValue);
        filtered = externalResults.filter(anime => {
            return typeValue === "" || anime.type === typeValue;
        });
    }

    renderAnime(filtered);
};

const fetchAnime = async () => {
    renderAnimeFilters();
    showStatusMessage("Cargando...");

    try {
        const response = await fetch("https://api.jikan.moe/v4/anime?limit=25");
        if (!response.ok) throw new Error("Respuesta no válida");

        const data = await response.json();
        allAnimeData = data.data;

        clearStatusMessage();
        renderAnime(allAnimeData);

        // Listeners
        document.getElementById("search-btn").addEventListener("click", applyFilters);
        document.getElementById("name-filter").addEventListener("keypress", (e) => {
            if (e.key === "Enter") applyFilters();
        });
    } catch (error) {
        showStatusMessage("Error al cargar el anime. Intenta de nuevo.", true);
        console.error(error);
    }
};

export { fetchAnime };
