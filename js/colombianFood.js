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

const renderFood = (foodList) => {
    const limitedList = foodList.slice(0, 20);

    const comidaHTML = limitedList.map(food => `
        <div class="food-card">
            <p><strong>Nombre:</strong> ${food.name}</p>
            <p><strong>Descripción:</strong> ${food.description || "Sin descripción"}</p>
            <p><strong>Ingredientes:</strong> ${food.ingredients || "No especificados"}</p>
            <img src="${food.imageUrl || "https://cloudfront-us-east-1.images.arcpublishing.com/infobae/FEC67PB62VC3VF6LF5KNEGB2EE.jpg"}" alt="${food.name}" />
        </div>
    `).join('');

    container.innerHTML = comidaHTML;
};

const fetchFood = async () => {
    showStatusMessage("Cargando...");

    try {
        const response = await fetch("https://api-colombia.com/api/v1/TypicalDish");
        if (!response.ok) throw new Error("Respuesta no válida");

        const data = await response.json(); 
        clearStatusMessage();
        renderFood(data);

    } catch (error) {
        showStatusMessage("Error al cargar los platos típicos. Intenta de nuevo.", true);
        console.error(error);
    }
};

export {fetchFood}