const cuentaAtras = document.querySelector("#cuenta-atras");
//const apertura = new Date("2026-12-12T11:00:00");
const apertura = new Date("2026-12-01T11:00:00");

const SEGUNDO = 1000;
const MINUTO = SEGUNDO * 60;
const HORA = MINUTO * 60;
const DIA = HORA * 24;

function actualizarCuentaAtras() {
    const ahora = new Date();
    const diferencia = apertura - ahora;

    if (diferencia <= 0) {
        cuentaAtras.textContent = "¡El mercadillo ya está abierto! 🎉";
        return;
    }

    const dias = Math.floor(diferencia / DIA);
    const horas = Math.floor((diferencia % DIA) / HORA);
    const minutos = Math.floor((diferencia % HORA) / MINUTO);
    const segundos = Math.floor((diferencia % MINUTO) / SEGUNDO);

    cuentaAtras.textContent = "Faltan " + dias + " días, " + horas + " horas, " + minutos + " minutos y " + segundos + " segundos";
}

actualizarCuentaAtras();
setInterval(actualizarCuentaAtras, 1000);