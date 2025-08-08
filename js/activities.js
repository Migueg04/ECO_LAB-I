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


const fetchActivities = async () => {
    showStatusMessage("Cargando...");

    try {
        let response = await fetch("http://bored.api.lewagon.com/api/activity/");
        if (!response.ok) throw new Error("Respuesta no válida");

        let data = await response.json();

        const activityToRender = `
            <div class="activity-card">
                <p><strong>Actividad:</strong> ${data.activity}</p>
                <p><strong>Tipo:</strong> ${data.type}</p>
                <p><strong>Participantes:</strong> ${data.participants}</p>
            </div>
            <button id="new-activity-btn">Nueva Actividad</button>
        `;

        clearStatusMessage();
        container.innerHTML = activityToRender;

        const newActivityBtn = document.getElementById("new-activity-btn");
        newActivityBtn.addEventListener("click", fetchActivities);
    } catch (error) {
        showStatusMessage("Error al cargar actividad. Intenta de nuevo.", true);
        console.error(error);
    }
};

export{fetchActivities};