// Referencias de mercado para SEDES / CENTROS DE INFUSIÓN en CDMX
// Tipos enfocados a: Local Comercial, Oficina / Consultorio, Casa c/ Uso de Suelo.
// Nota: Los portales inmobiliarios bloquean extracción automática directa, por lo que esta base
// incluye referencias realistas de mercado + enlaces directos a portales comerciales/oficinas
// y un gestor para agregar tus propios anuncios encontrados.

window.RENTAL_DATA = [
  // === SANTA FE (~250 m2 + ESTACIONAMIENTO PARA SEDE) ===
  {
    id: "sf-sede-1",
    isSample: true,
    zoneGroup: "santafe",
    alcaldia: "Cuajimalpa",
    colonia: "Av. Santa Fe / Parque La Mexicana",
    title: "Local comercial amplio en planta baja — corredor Av. Santa Fe",
    type: "Local Comercial",
    usoSuelo: "Comercial / Servicios de Salud",
    accesibilidad: "Planta baja (acceso directo sin escaleras)",
    price: 89000,
    maintenance: 12500,
    area: 250,
    parking: 5,
    bathrooms: 3,
    lat: 19.3592,
    lng: -99.2755,
    address: "Av. Santa Fe, Col. Cruz Manca / La Mexicana, Cuajimalpa",
    pros: ["Acceso a pie de calle para pacientes", "5 cajones + valet/pensión plaza", "Frente amplio para recepción y sala de espera"],
    cons: ["Mantenimiento de plaza adicional", "Renta + IVA"],
    portalUrl: "https://www.inmuebles24.com/locales-comerciales-en-renta-en-santa-fe-cuajimalpa.html",
    images: [
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: "sf-sede-2",
    isSample: true,
    zoneGroup: "santafe",
    alcaldia: "Álvaro Obregón",
    colonia: "Prol. Paseo de la Reforma",
    title: "Piso médico / oficina acondicionada en Torre Corporativa Reforma",
    type: "Oficina / Consultorio",
    usoSuelo: "Oficinas / Consultorios",
    accesibilidad: "Elevador amplio + acceso vehicular techado",
    price: 92500,
    maintenance: 18500,
    area: 250,
    parking: 6,
    bathrooms: 4,
    lat: 19.3663,
    lng: -99.2612,
    address: "Prol. Paseo de la Reforma, Santa Fe, Álvaro Obregón",
    pros: ["6 cajones fijos incluidos", "Divisiones para privados/cubículos", "Seguridad 24/7 y planta de emergencia"],
    cons: ["Mantenimiento alto", "Verificar permiso específico para giro de salud"],
    portalUrl: "https://www.spot2.mx/",
    images: [
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: "sf-sede-3",
    isSample: true,
    zoneGroup: "santafe",
    alcaldia: "Álvaro Obregón",
    colonia: "Av. Vasco de Quiroga (cerca Hospital ABC)",
    title: "Espacio médico / comercial en torre cerca del Hospital ABC Santa Fe",
    type: "Oficina / Consultorio",
    usoSuelo: "Servicios Médicos / Oficinas",
    accesibilidad: "Elevador camillero y rampa de acceso",
    price: 98000,
    maintenance: 15000,
    area: 245,
    parking: 5,
    bathrooms: 3,
    lat: 19.3641,
    lng: -99.2698,
    address: "Av. Vasco de Quiroga, Santa Fe, Álvaro Obregón",
    pros: ["Ubicación médica estratégica junto a Hospital ABC", "Aire acondicionado y tomas eléctricas listas", "Estacionamiento para visitantes"],
    cons: ["Precio por m² de gama alta"],
    portalUrl: "https://www.lamudi.com.mx/cdmx/alvaro-obregon/santa-fe/oficina/renta/",
    images: [
      "https://images.unsplash.com/photo-1519494080410-f9aa76cb4283?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: "sf-sede-4",
    isSample: true,
    zoneGroup: "santafe",
    alcaldia: "Cuajimalpa",
    colonia: "Contadero / Carretera México-Toluca",
    title: "Casa con uso de suelo comercial/oficinas en Contadero",
    type: "Casa c/ Uso de Suelo",
    usoSuelo: "Uso de Suelo Comercial / Oficinas",
    accesibilidad: "Planta baja amplia + patio de maniobras",
    price: 64000,
    maintenance: 0,
    area: 265,
    parking: 6,
    bathrooms: 4,
    lat: 19.3518,
    lng: -99.2981,
    address: "Camino a Contadero / México-Toluca, Cuajimalpa",
    pros: ["Menor costo por m² en Santa Fe", "Sin cuota de mantenimiento", "6 cajones propios en batería"],
    cons: ["Requiere adecuación interior (fit-out) para sillones de infusión"],
    portalUrl: "https://propiedades.com/cdmx/cuajimalpa-de-morelos/locales-comerciales-renta",
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=900&q=80"
    ]
  },

  // === SUR DE LA CIUDAD (SEDES / ESPACIOS ECONÓMICOS) ===
  {
    id: "sur-sede-1",
    isSample: true,
    zoneGroup: "sur",
    alcaldia: "Tlalpan",
    colonia: "Zona de Hospitales / Toriello Guerra",
    title: "Casa adaptada para clínica / consultorios en Zona de Hospitales",
    type: "Casa c/ Uso de Suelo",
    usoSuelo: "Salud / Clínicas y Consultorios",
    accesibilidad: "Planta baja con rampa + 2 niveles",
    price: 52000,
    maintenance: 0,
    area: 240,
    parking: 5,
    bathrooms: 4,
    lat: 19.2912,
    lng: -99.1588,
    address: "Col. Toriello Guerra (cerca Médica Sur e INCMNSZ), Tlalpan",
    pros: ["Corredor médico consolidado", "5 cajones de estacionamiento", "Sin cuota de mantenimiento"],
    cons: ["Inmueble tradicional, puede requerir actualización eléctrica"],
    portalUrl: "https://www.inmuebles24.com/locales-comerciales-en-renta-en-tlalpan.html",
    images: [
      "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: "sur-sede-2",
    isSample: true,
    zoneGroup: "sur",
    alcaldia: "Tlalpan",
    colonia: "Coapa / Canal de Miramontes",
    title: "Local comercial económico en planta baja sobre Miramontes",
    type: "Local Comercial",
    usoSuelo: "Comercial / Servicios",
    accesibilidad: "100% Planta baja a pie de avenida",
    price: 42000,
    maintenance: 2500,
    area: 210,
    parking: 4,
    bathrooms: 3,
    lat: 19.2989,
    lng: -99.1318,
    address: "Canal de Miramontes, Coapa, Tlalpan",
    pros: ["Excelente relación precio/m² en el sur", "Todo en un solo nivel (ideal para pacientes)", "4 cajones al frente"],
    cons: ["Avenida con tráfico en horas pico"],
    portalUrl: "https://www.lamudi.com.mx/cdmx/tlalpan/local-comercial/renta/",
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: "sur-sede-3",
    isSample: true,
    zoneGroup: "sur",
    alcaldia: "Coyoacán",
    colonia: "Av. División del Norte / Taxqueña",
    title: "Local / Piso amplio para clínica o centro de atención en Coyoacán",
    type: "Local Comercial",
    usoSuelo: "Comercial / Oficinas / Salud",
    accesibilidad: "Planta baja + elevador a mezzanine",
    price: 48500,
    maintenance: 3000,
    area: 230,
    parking: 4,
    bathrooms: 3,
    lat: 19.3391,
    lng: -99.1462,
    address: "Av. División del Norte, Coyoacán",
    pros: ["Gran conectividad (Metro/Trolebús/Eje)", "4 cajones asignados", "Espacio abierto fácil de modular"],
    cons: ["Requiere verificar dictamen de uso de suelo para infusión"],
    portalUrl: "https://www.lamudi.com.mx/cdmx/coyoacan/local-comercial/renta/",
    images: [
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: "sur-sede-4",
    isSample: true,
    zoneGroup: "sur",
    alcaldia: "Álvaro Obregón",
    colonia: "Las Águilas / Periférico Sur",
    title: "Casa con uso de suelo oficinas/clínica cerca de Periférico y Supervía",
    type: "Casa c/ Uso de Suelo",
    usoSuelo: "Oficinas / Servicios",
    accesibilidad: "Planta baja amplia + jardín adaptable",
    price: 58000,
    maintenance: 0,
    area: 260,
    parking: 5,
    bathrooms: 3.5,
    lat: 19.3495,
    lng: -99.2055,
    address: "Calz. de las Águilas, Álvaro Obregón",
    pros: ["Conecta Sur con Santa Fe en 15 min por Supervía", "5 estacionamientos internos", "260 m² en precio competitivo"],
    cons: ["Zonas con pendiente"],
    portalUrl: "https://propiedades.com/cdmx/alvaro-obregon/locales-comerciales-renta",
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80"
    ]
  }
];
