 const Horas = document.getElementById ('Horas');
const Minutos = document.getElementById ('Minutos');
const Segundos = document.getElementById ('Segundos');

const Relogio=setInterval(function time(){
    let dateToday=new Date();
    let hr=dateToday.getHours();
    let min=dateToday.getMinutes();
    let se=dateToday.getSeconds();

    if (hr < 10) hr='0'+ hr;
    if (min < 10) min='0'+ min;
    if (se < 10) se='0'+ se;
    Horas.textContent=hr;
    Minutos.textContent=min;
    Segundos.textContent=se
})