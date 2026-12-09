console.log("¡Hola desde JavaScript!");

const cuentaAtras = document.querySelector("#cuenta-atras");

const apertura = new Date("2026-12-12T11:00:00");
const ahora = new Date();

console.log(apertura);
console.log(ahora);

const diferencia = apertura - ahora;
console.log(diferencia);

const SEGUNDO = 1000;
const MINUTO = SEGUNDO * 60;
const HORA = MINUTO * 60;
const DIA = HORA * 24;

const dias = Math.floor(diferencia / DIA);
const horas = Math.floor((diferencia % DIA) / HORA);
const minutos = Math.floor((diferencia % HORA) / MINUTO);
const segundos = Math.floor((diferencia % MINUTO) / SEGUNDO);

console.log(dias, horas, minutos, segundos);
cuentaAtras.textContent = "Faltan " + dias + " días, " + horas + " horas, " + minutos + " minutos y " + segundos + " segundos";

