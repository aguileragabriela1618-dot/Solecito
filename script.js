// Lista de frases
const frases = [
  "Eres mi estrella 🌟",
  "Eres mi solecito ☀️",
  "Mi corazón late por ti ❤️",
  "Te quiero de aquí a la luna 🌙",
  "Aunque es poco, no solo te quiero, TE AMO 🫀",
  "Te amo de aquí hasta el infinito y más allá",
  "Ida y vuelta multiplicado por trillones de veces",
  "Contigo todo es más bonito 💖",
  "Contigo puedo ser yo 🥺",
  "Quédate a mi lado, demostraré todo el amor que tengo hacia ti y nunca le dejaré sin mi compañía ❤️",
  "Cuando estoy contigo siento paz, y eso me hace feliz",
  "Sé que me equivoqué, solecito, y duele mi equivocación 😢",
  "No necesito que seas perfecta ni que el mundo gire a tu alrededor", 
  "Ni tampoco que me trates con cariño, podemos estar, no como antes sino ser mejores",
  "Lo que me conmueve es cómo, incluso en tu forma única de ser, logras iluminar mis días.",
  "Eres mi sol y mi espejo, y contigo aprendo a querer más allá de las apariencias 🌻🌷",
  "Quiero que seas la última persona que vea cuando mi corazón deje de latir 💞",
  "TE AMO SOLECITO",
  "Y no solo con palabras se lo diré, si no con hechos, déjeme demostrarle",
  "Solo pido eso 🫂 un abrazo a la diatancia y espero que se encuentre super bien",
   "Y que esté alimentandose para que esté más fuerte cada día 💪🏻",
  "Que le siga haciendo que su mamita se sienta orgullosa de usted, mi guerrera 🥷🏻",
  "También estoy orgullosa de ti 🥰",
  "Feliz noche"
 
];

// Contador para recorrer frases
let indice = 0;

function mostrarFrase() {
  // Mostrar la frase actual
  document.getElementById("frase").textContent = frases[indice];

  // Avanzar al siguiente índice
  indice++;

  // Si llegamos al final, reiniciamos
  if (indice >= frases.length) {
    indice = 0;
  }
}

// Corazones flotando
function crearCorazon() {
  const corazon = document.createElement("div");
  corazon.classList.add("heart");

  // Aquí decides qué emoji mostrar
  const opciones = ["❤️", "🌻", "🌷"];
  corazon.textContent = opciones[Math.floor(Math.random() * opciones.length)];

  corazon.style.left = Math.random() * window.innerWidth + "px";
  document.body.appendChild(corazon);

  // Eliminar después de la animación
  setTimeout(() => {
    corazon.remove();
  }, 5000);
}

// Generar corazones cada cierto tiempo
setInterval(crearCorazon, 800);
