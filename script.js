document.getElementsByTagName("h1")[0].style.fontSize = "6vw";
// Data da última ocorrência registrada

const ultimaOcorrencia =
new Date("2026-05-10");

const hoje = new Date();

const diferenca =
Math.floor(
(hoje - ultimaOcorrencia)
/
(1000 * 60 * 60 * 24)
);

document.getElementById(
"diasSemCrime"
).innerText = diferenca;
Analandia-em-Alerta/

index.html
style.css
script.js

mascote.png

denuncia.html
estatisticas.html
contatos.html
sobre.html