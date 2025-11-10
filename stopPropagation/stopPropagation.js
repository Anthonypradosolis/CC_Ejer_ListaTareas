const padre = document.getElementById("padre");
const hijo = document.getElementById("hijo");


padre.addEventListener("click",(evento)=>{
    alert("Estas clickeando en el padre");
    evento.stopPropagation();

});

hijo.addEventListener("click", (evento) => {
    alert("Estas clickeando en el hijo");
    evento.stopPropagation();

});






