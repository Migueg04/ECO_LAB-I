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


const fetchCatfacts = async () => {
    showStatusMessage("Cargando...");

    try {
        let response = await fetch("https://catfact.ninja/fact");
        if (!response.ok) throw new Error("Respuesta no válida");

        let data = await response.json();

        const catfactToRender = `
            <div class="activity-card">
                <p><strong>Dato Curioso:</strong> ${data.fact}</p>
            </div>
            <button id="new-catfact-btn">Nuevo Facto</button>
        `;

        clearStatusMessage();
        container.innerHTML = catfactToRender;

        const newCatfactBtn = document.getElementById("new-catfact-btn");
        newCatfactBtn.addEventListener("click", fetchCatfacts);
    } catch (error) {
        showStatusMessage("Error al cargar actividad. Intenta de nuevo.", true);
        console.error(error);
    }
};





export{fetchCatfacts};