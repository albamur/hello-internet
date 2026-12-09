const elDias = document.querySelector("#dias");
const elHoras = document.querySelector("#horas");
const elMinutos = document.querySelector("#minutos");
const elSegundos = document.querySelector("#segundos");
const apertura = new Date("2026-12-12T11:00:00");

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

    elDias.textContent = dias;
    elHoras.textContent = horas;
    elMinutos.textContent = minutos;
    elSegundos.textContent = segundos;
}

actualizarCuentaAtras();
setInterval(actualizarCuentaAtras, 1000);