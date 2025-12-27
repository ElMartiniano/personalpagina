const imagenes = [
  { src: "corneliu-zelea.jpeg" },
  { src: "Francis.jpg" },
  { src: "Freda.jpeg" },
  { src: "Degrelle.JPG"},
  { src: "Tiso.jpg"},
  { src: "pavelic.jpg"},
  { src: "mao.jpg"},
  { src: "Evola.jpg"},
  { src: "papa.jpg"}
];

let indice = 0;

const img = document.getElementById("imagen-slider");
const btnSig = document.getElementById("btn-siguiente");
const btnAnt = document.getElementById("btn-anterior");

function actualizarImagen() {
  img.src = imagenes[indice].src;
  img.alt = imagenes[indice].texto;
}

btnSig.addEventListener("click", () => {
  indice = (indice + 1) % imagenes.length;
  actualizarImagen();
});

btnAnt.addEventListener("click", () => {
  indice = (indice - 1 + imagenes.length) % imagenes.length;
  actualizarImagen();
});

actualizarImagen();
