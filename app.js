document.addEventListener("DOMContentLoaded", () => {
    BatmanThemeToggle();
    ContactForm();
    fetchServicios();
    fetchNosotros();
});

function BatmanThemeToggle() {
    const themeBtn = document.getElementById("theme-toggle");
    const htmlElement = document.documentElement;

    themeBtn.addEventListener("click", () => {
        const currentTheme = htmlElement.getAttribute("data-theme");
        if (currentTheme === "light") {
            htmlElement.setAttribute("data-theme", "dark");
            themeBtn.textContent = " Modo Día";
        } else {
            htmlElement.setAttribute("data-theme", "light");
            themeBtn.textContent = "Modo Noche";
        }
    });
}

function ContactForm() {
    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("form-feedback");

    form.addEventListener("submit", (e) => {
        e.preventDefault(); 

        const nombre = document.getElementById("nombre").value.trim();
        const servicio = document.getElementById("servicio-select").value;
        const mensaje = document.getElementById("mensaje").value.trim();

        if (nombre.length < 3 || mensaje.length < 10 || servicio === "") {
            feedback.textContent = "Ingrese los datos correctamente";
            feedback.className = "error-msg";
            return;
        }

        console.log("--- Datos del Formulario ---");
        console.log("Nombre:", nombre);
        console.log("Servicio:", servicio);
        console.log("Mensaje:", mensaje);

        feedback.textContent = "Ingresado";
        feedback.className = "success-msg";
        form.reset();
    });
}

async function fetchServicios() {
    const url = "https://ciisa.coningenio.cl/v1/services/";
    const container = document.getElementById("servicios-container");

    try {
        const response = await fetch(url, {
            method: "GET",
            headers: {
                "Authorization": "Bearer ciisa"
            }
        });
        
        if (!response.ok) throw new Error("Error");
        
        const data = await response.json();
        renderServicios(data, container);
    } catch (error) {
        console.error(error);
        container.innerHTML = "<p>Error</p>";
    }
}

function renderServicios(servicios, container) {
    servicios.forEach(srv => {
        const article = document.createElement("article");
        article.className = "card";
        article.innerHTML = `
            <h3>${srv.name || 'Servicio'}</h3>
            <p>${srv.description || 'Sin descripción'}</p>
        `;
        container.appendChild(article);
    });
}

async function fetchNosotros() {
    const url = "https://ciisa.coningenio.cl/v1/about-us/";
    const container = document.getElementById("nosotros-container");

    try {
        const response = await fetch(url, {
            method: "GET",
            headers: {
                "Authorization": "Bearer ciisa"
            }
        });
        
        if (!response.ok) throw new Error("Error");

        const data = await response.json();
         container.innerHTML = `
            <div class="card">
                <h3>Misión</h3>
                <p>${data.mision || 'Información cargando'}</p>
                <h3>Visión</h3>
                <p>${data.vision || 'cargando'}</p>
            </div>
        `;
    } catch (error) {
        console.error(error);
        container.innerHTML = "<p>Error.</p>";
    }
}