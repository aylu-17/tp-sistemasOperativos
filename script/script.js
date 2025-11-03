const preguntas = [
  {
    pregunta: "¿Qué es un sistema operativo?",
    opciones: [
      "Un conjunto de programas que administra los recursos del hardware",
      "Un dispositivo de almacenamiento",
      "Un lenguaje de programación",
      "Un tipo de firmware"
    ],
    correcta: 0
  },
  {
    pregunta: "¿Cuál de las siguientes funciones realiza un sistema operativo?",
    opciones: [
      "Administrar recursos y ejecutar programas",
      "Mejorar la resolución de pantalla",
      "Instalar controladores automáticamente",
      "Aumentar la velocidad del Internet"
    ],
    correcta: 0
  },
  {
    pregunta: "¿Qué tipo de sistema operativo permite que varios usuarios trabajen al mismo tiempo?",
    opciones: ["Monousuario", "Multiusuario", "Monotarea", "Distribuido"],
    correcta: 1
  },
  {
    pregunta: "¿Qué tipo de sistema operativo permite ejecutar varios programas simultáneamente?",
    opciones: ["Monotarea", "Multitarea", "Tiempo real", "Embebido"],
    correcta: 1
  },
  {
    pregunta: "¿Qué tipo de sistema operativo responde de forma inmediata a eventos externos?",
    opciones: ["Distribuido", "De red", "Tiempo real", "De escritorio"],
    correcta: 2
  },
  {
    pregunta: "¿Cuál de estos es un sistema operativo de código abierto?",
    opciones: ["Windows", "Linux", "macOS", "iOS"],
    correcta: 1
  },
  {
    pregunta: "¿Qué componente actúa como núcleo del sistema operativo?",
    opciones: ["Shell", "Kernel", "Interfaz gráfica", "Driver"],
    correcta: 1
  },
  {
    pregunta: "¿Qué función cumple el kernel?",
    opciones: [
      "Administrar la comunicación entre hardware y software",
      "Mostrar la interfaz de usuario",
      "Eliminar archivos temporales",
      "Actualizar controladores automáticamente"
    ],
    correcta: 0
  },
  {
    pregunta: "¿Qué es el firmware?",
    opciones: [
      "Software básico grabado en chips que controla el hardware",
      "Una aplicación de usuario",
      "Un sistema operativo móvil",
      "Un antivirus preinstalado"
    ],
    correcta: 0
  },
  {
    pregunta: "¿Qué hace la BIOS al encender el equipo?",
    opciones: [
      "Carga el sistema operativo directamente",
      "Realiza pruebas al hardware y lo inicializa",
      "Ejecuta la interfaz gráfica del sistema",
      "Inicia el navegador predeterminado"
    ],
    correcta: 1
  },
  {
    pregunta: "¿Qué ventaja tiene UEFI frente a la BIOS tradicional?",
    opciones: [
      "Permite gráficos 3D",
      "Soporta discos mayores y una interfaz moderna",
      "No necesita disco duro",
      "No requiere energía eléctrica"
    ],
    correcta: 1
  },
  {
    pregunta: "¿Qué esquema de partición permite más de 4 particiones y soporta discos grandes?",
    opciones: ["MBR", "GPT", "NTFS", "FAT32"],
    correcta: 1
  },
  {
    pregunta: "¿Cuál es una de las funciones del sistema operativo en la gestión de procesos?",
    opciones: [
      "Sincronizar y controlar la ejecución de programas",
      "Actualizar automáticamente los drivers",
      "Crear accesos directos en el escritorio",
      "Limpiar la memoria caché"
    ],
    correcta: 0
  },
  {
    pregunta: "¿Qué tipo de sistema operativo utilizan principalmente los teléfonos móviles?",
    opciones: ["Multitarea", "De servidor", "Móvil", "Distribuido"],
    correcta: 2
  },
  {
    pregunta: "¿Qué interfaz permite interactuar gráficamente con el sistema operativo?",
    opciones: ["CLI", "GUI", "BIOS", "UEFI"],
    correcta: 1
  },
  {
    pregunta: "¿Qué hace el administrador de tareas?",
    opciones: [
      "Muestra procesos y uso de recursos del sistema",
      "Optimiza la velocidad de Internet",
      "Borra virus del sistema",
      "Crea nuevas particiones de disco"
    ],
    correcta: 0
  }
];

  let indice = 0;
  let puntaje = 0;
  const preguntaEl = document.getElementById("pregunta");
  const opcionesEl = document.getElementById("opciones");
  const resultadoEl = document.getElementById("resultado");
  const btnSiguiente = document.getElementById("siguiente");

  function mostrarPregunta() {
    const actual = preguntas[indice];
    preguntaEl.textContent = actual.pregunta;
    opcionesEl.innerHTML = "";
    resultadoEl.textContent = "";
    btnSiguiente.disabled = true;

    actual.opciones.forEach((texto, i) => {
      const boton = document.createElement("button");
      boton.textContent = texto;
      boton.className = "btn";
      boton.onclick = () => seleccionar(i, boton);
      opcionesEl.appendChild(boton);
    });
  }

  function seleccionar(indiceSeleccionado, boton) {
    const actual = preguntas[indice];
    const botones = opcionesEl.querySelectorAll("button");

    // Deshabilitar todos los botones después de una selección
    botones.forEach(b => (b.disabled = true));

    // Marcar la respuesta correcta o incorrecta
    if (indiceSeleccionado === actual.correcta) {
      boton.style.background = "#10b981"; // verde
      resultadoEl.textContent = "✅ ¡Correcto!";
      resultadoEl.style.color = "#10b981";
      puntaje++;
    } else {
      boton.style.background = "#ef4444"; // rojo
      resultadoEl.textContent = "❌ Incorrecto";
      resultadoEl.style.color = "#ef4444";
      // Marcar cuál era la correcta
      botones[actual.correcta].style.background = "#10b981";
    }

    // Activar botón siguiente
    btnSiguiente.disabled = false;
  }

  function siguientePregunta() {
    indice++;
    if (indice < preguntas.length) {
      mostrarPregunta();
    } else {
      preguntaEl.textContent = "🎉 ¡Fin del quiz!";
      opcionesEl.innerHTML = "";
      resultadoEl.innerHTML = `Tu puntaje final es <b>${puntaje}</b> de <b>${preguntas.length}</b>.`;
      btnSiguiente.style.display = "none";
    }
  }

  mostrarPregunta();