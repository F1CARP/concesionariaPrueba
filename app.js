// Cambiá este número por el WhatsApp de la concesionaria (código de país + área, sin + ni espacios)
const WHATSAPP_NUMERO = "5491112345678";

// Arreglo de autos disponibles actualmente
const autos = [
  {
    id: 1,
    marca: "Toyota",
    modelo: "Corolla SE-G Híbrido",
    anio: 2023,
    precio: "USD 24.500",
    km: "28.000 km",
    motor: "1.8 Híbrido",
    transmision: "Automática eCVT",
    color: "Gris Plata",
    descripcion: "Único dueño, service oficial al día, tapizado de cuero y climatizador bizona.",
    fotos: [
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80"
    ]
  },
  {
    id: 2,
    marca: "Volkswagen",
    modelo: "Golf Highline",
    anio: 2021,
    precio: "USD 19.800",
    km: "52.000 km",
    motor: "1.4 TSI",
    transmision: "Automática DSG",
    color: "Blanco Puro",
    descripcion: "Excelente estado general, cubiertas nuevas, control crucero adaptativo y cámara de retroceso.",
    fotos: [
      "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1000&q=80"
    ]
  },
  {
    id: 3,
    marca: "Ford",
    modelo: "Ranger XLT",
    anio: 2022,
    precio: "USD 31.200",
    km: "41.000 km",
    motor: "3.2 Turbodiésel",
    transmision: "Automática 6 vel.",
    color: "Azul Metálico",
    descripcion: "Lista para transferir, lona marítima, estribos y mantenimiento comprobable.",
    fotos: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80"
    ]
  }
];

const catalogoGrid = document.getElementById("catalogo-grid");
const contadorAutos = document.getElementById("contador-autos");

const fotoPrincipal = document.getElementById("foto-principal");
const miniaturasEl = document.getElementById("miniaturas");
const autoAnioEstado = document.getElementById("auto-anio-estado");
const autoTitulo = document.getElementById("auto-titulo");
const autoPrecio = document.getElementById("auto-precio");
const autoDescripcion = document.getElementById("auto-descripcion");
const autoKm = document.getElementById("auto-km");
const autoMotor = document.getElementById("auto-motor");
const autoTransmision = document.getElementById("auto-transmision");
const autoColor = document.getElementById("auto-color");
const btnWhatsapp = document.getElementById("btn-whatsapp");

let autoSeleccionadoId = autos[0]?.id ?? null;

function cambiarFotoPrincipal(url, alt, index) {
  fotoPrincipal.src = url;
  fotoPrincipal.alt = alt;

  const botones = miniaturasEl.querySelectorAll(".miniatura-btn");
  botones.forEach((btn, i) => {
    btn.classList.toggle("activa", i === index);
  });
}

function renderizarMiniaturas(auto) {
  miniaturasEl.innerHTML = "";
  const tituloCompleto = `${auto.marca} ${auto.modelo} ${auto.anio}`;

  auto.fotos.forEach((url, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `miniatura-btn ${index === 0 ? "activa" : ""}`;
    btn.setAttribute("aria-label", `Ver foto ${index + 1} de ${tituloCompleto}`);

    const img = document.createElement("img");
    img.src = url;
    img.alt = `${tituloCompleto} - foto ${index + 1}`;

    btn.addEventListener("click", () => {
      cambiarFotoPrincipal(url, `${tituloCompleto} - foto ${index + 1}`, index);
    });

    btn.appendChild(img);
    miniaturasEl.appendChild(btn);
  });
}

function actualizarLinkWhatsapp(auto) {
  const mensaje = `Hola! Me interesa consultar por el ${auto.marca} ${auto.modelo} (${auto.anio}) publicado a ${auto.precio}.`;
  btnWhatsapp.href = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
}

function mostrarDetalleAuto(id, hacerScroll = false) {
  const auto = autos.find((item) => item.id === id);
  if (!auto) return;

  autoSeleccionadoId = auto.id;
  const tituloCompleto = `${auto.marca} ${auto.modelo}`;

  autoAnioEstado.textContent = `Año ${auto.anio} · Disponible`;
  autoTitulo.textContent = tituloCompleto;
  autoPrecio.textContent = auto.precio;
  autoDescripcion.textContent = auto.descripcion;
  autoKm.textContent = auto.km;
  autoMotor.textContent = auto.motor;
  autoTransmision.textContent = auto.transmision;
  autoColor.textContent = auto.color;

  if (auto.fotos.length > 0) {
    cambiarFotoPrincipal(auto.fotos[0], `${tituloCompleto} ${auto.anio}`, 0);
  }
  renderizarMiniaturas(auto);
  actualizarLinkWhatsapp(auto);

  // Marca la tarjeta activa en la grilla
  document.querySelectorAll(".auto-card").forEach((card) => {
    card.classList.toggle("seleccionado", Number(card.dataset.id) === auto.id);
  });

  if (hacerScroll) {
    document.getElementById("detalle-auto").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function renderizarCatalogo() {
  contadorAutos.textContent = `${autos.length} ${autos.length === 1 ? "auto" : "autos"}`;
  catalogoGrid.innerHTML = "";

  autos.forEach((auto) => {
    const card = document.createElement("article");
    card.className = `auto-card ${auto.id === autoSeleccionadoId ? "seleccionado" : ""}`;
    card.dataset.id = auto.id;

    card.innerHTML = `
      <img src="${auto.fotos[0] || ""}" alt="${auto.marca} ${auto.modelo} ${auto.anio}" />
      <div class="auto-card-body">
        <div class="auto-card-titulo">${auto.marca} ${auto.modelo}</div>
        <div class="auto-card-meta">${auto.anio} · ${auto.km}</div>
        <div class="auto-card-precio">${auto.precio}</div>
      </div>
    `;

    card.addEventListener("click", () => {
      mostrarDetalleAuto(auto.id, true);
    });

    catalogoGrid.appendChild(card);
  });
}

renderizarCatalogo();
if (autoSeleccionadoId !== null) {
  mostrarDetalleAuto(autoSeleccionadoId, false);
}
