const materias = [
    { nombre: "redes", finalId: "final-redes" },
    { nombre: "aprendizaje", finalId: "final-aprendizaje" },
    { nombre: "optimizacion", finalId: "final-optimizacion" },
    { nombre: "bd", finalId: "final-bd" },
    { nombre: "web", finalId: "final-web" },
    { nombre: "paradigmas", finalId: "final-paradigmas" }
  ];
  
  // ============================
  // Guardar en Local Storage
  // ============================
  function guardarDatos() {
    let data = {};
    materias.forEach(materia => {
      for (let i = 1; i <= 3; i++) {
        const id = materia.nombre + i;
        data[id] = document.getElementById(id).value;
      }
    });
    localStorage.setItem("calificaciones", JSON.stringify(data));
  }
  
  // ============================
  // Cargar desde Local Storage
  // ============================
  function cargarDatos() {
    const data = JSON.parse(localStorage.getItem("calificaciones"));
    if (!data) return;
  
    materias.forEach(materia => {
      for (let i = 1; i <= 3; i++) {
        const id = materia.nombre + i;
        if (data[id] !== undefined) {
          document.getElementById(id).value = data[id];
        }
      }
    });
  
    // Calcular automáticamente al cargar
    calcularPromedios();
  }
  
  // ============================
  // Calcular promedios
  // ============================
  function calcularPromedios() {
    let sumaFinales = 0;
  
    materias.forEach(materia => {
      const p1 = parseFloat(document.getElementById(materia.nombre + "1").value) || 0;
      const p2 = parseFloat(document.getElementById(materia.nombre + "2").value) || 0;
      const p3 = parseFloat(document.getElementById(materia.nombre + "3").value) || 0;
  
      const promedio = (p1 + p2 + p3) / 3;
      sumaFinales += promedio;
  
      document.getElementById(materia.finalId).textContent = promedio ? promedio.toFixed(2) : "-";
    });
  
    const promedioFinal = sumaFinales / materias.length;
    document.getElementById("resultado-final").textContent =
      "Promedio final: " + promedioFinal.toFixed(2);
  
    // Guardar cada vez que se calcula
    guardarDatos();
  }
  
  // ============================
  // Listeners para auto-guardar
  // ============================
  window.onload = () => {
    cargarDatos();
  
    materias.forEach(materia => {
      for (let i = 1; i <= 3; i++) {
        document.getElementById(materia.nombre + i).addEventListener("input", calcularPromedios);
      }
    });
  };
  