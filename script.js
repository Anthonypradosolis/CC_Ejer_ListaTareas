// 1. SELECCIÓN DE ELEMENTOS
// Usa getElementById, querySelector, querySelectorAll, getElementsByClassName

const titulo_principal = document.getElementById('titulo-principal');
const formulario_tarea = document.getElementById('formulario-tarea');
const lista_tareas = document.getElementById('lista-tareas');
const estadisticas = document.getElementById('estadisticas');

const input_tarea = document.querySelector('#input-tarea');
const prioridad_tarea = document.querySelector('#prioridad-tarea');
const btn_agregar = document.querySelector('.btn-agregar');

const botones = document.querySelectorAll('.btn');

const tareas_item = document.getElementsByClassName('tarea-item');

// 2. FUNCIONES AUXILIARES
// Función para crear una nueva tarea (usa createElement, appendChild, setAttribute)

function actualizarContadores(){
    const total = lista_tareas.children.length;
    const completadas = lista_tareas.querySelectorAll('.completada').length;
    const pendientes = total - completadas;

    const totalSpan = document.getElementById('total-tareas');
    const completadasSpan = document.getElementById('tareas-completadas');
    const pendientesSpan = document.getElementById('tareas-pendientes');

    if(totalSpan) totalSpan.textContent = total;
    if(completadasSpan) completadasSpan.textContent = completadas;
    if(pendientesSpan) pendientesSpan.textContent = pendientes;

    // mostrar/ocultar mensaje vacío y sección de estadísticas
    const mensajeVacio = document.getElementById('mensaje-vacio');
    if(mensajeVacio){
        mensajeVacio.style.display = total === 0 ? 'block' : 'none';
    }
    if(estadisticas){
        if(total === 0){
            estadisticas.classList.add('oculto');
        } else {
            estadisticas.classList.remove('oculto');
        }
    }
}

function crearTareas(textoTarea,prioridad){
    const li = document.createElement("li");
    // añadir clase para identificar la tarea (útil para filtros y estilos)
    li.classList.add('tarea-item');
    const checkbox = document.createElement("input");
    const spanTexto = document.createElement("span");
    const spanPrioridad = document.createElement("span");
    const btnEliminar = document.createElement("button");

    checkbox.setAttribute("type","checkbox");
    checkbox.setAttribute("class","tarea-checkbox");

    spanTexto.classList.add("tarea-texto");
    spanPrioridad.classList.add("tarea-prioridad");

    btnEliminar.classList.add("btn-eliminar");

    spanTexto.textContent = textoTarea;
    spanPrioridad.textContent = prioridad;
    btnEliminar.textContent = "Eliminar";

    li.appendChild(checkbox);
    li.appendChild(spanTexto);
    li.appendChild(spanPrioridad);
    li.appendChild(btnEliminar);

    lista_tareas.appendChild(li);
    btnEliminar.addEventListener("click",()=>{
        lista_tareas.removeChild(li); // utilizamos el removeChild 
        actualizarContadores();
    }) 

    checkbox.addEventListener("change",(e)=>{
        e.stopPropagation();
        // marcar o desmarcar como completada (usar nombre de clase sin el punto)
        if(checkbox.checked){
            li.classList.add('completada');
        } else {
            li.classList.remove('completada');
        }
        actualizarContadores();
    })

}

function filtrarTareas(filtro){
    const todasLasTareas = document.getElementsByClassName('tarea-item');
    for(let tarea of todasLasTareas){
        const estaCompletada = tarea.classList.contains('completada');

        switch(filtro){
            case 'todas':
                tarea.classList.remove("oculto");
                break;
            case 'completadas':
                if(estaCompletada){
                    tarea.classList.remove("oculto");
                } else{
                    tarea.classList.add("oculto");
                }
                break;
            case 'pendientes':
                if (!estaCompletada) {
                    tarea.classList.remove("oculto");
                } else {
                    tarea.classList.add("oculto");
                }
                break;      
        }
    }
}

formulario_tarea.addEventListener("submit",(evento)=>{
    evento.preventDefault();
    const textoTarea = input_tarea.value.trim();
    const prioridad = prioridad_tarea.value;
    // validar que el texto no esté vacío
    if(textoTarea === '') return;
    crearTareas(textoTarea,prioridad);
    // limpiar el input y actualizar contadores
    input_tarea.value = '';
    input_tarea.focus();
    actualizarContadores();
});

btnMostrarTodas = document.getElementById("btn-mostrar-todas");
btnMostrarCompletadas = document.getElementById("btn-mostrar-completadas");
btnMostrarPendientes = document.getElementById("btn-mostrar-pendientes");
btnEliminarCompletadas = document.getElementById("btn-eliminar-completadas");

btnMostrarTodas.addEventListener("click",(e)=>{
    e.preventDefault();
    filtrarTareas("todas");
})

btnMostrarCompletadas.addEventListener('click',(e)=>{
    e.preventDefault();
    filtrarTareas('completadas');
});

btnMostrarPendientes.addEventListener('click',(e)=>{
    e.preventDefault();
    filtrarTareas('pendientes');
});

btnEliminarCompletadas.addEventListener('click',(e)=>{
    e.preventDefault();
    const completadas = lista_tareas.querySelectorAll('.completada');
    completadas.forEach(item => item.remove());
    actualizarContadores();
});


// Función para actualizar estadísticas (usa textContent)



// Función para eliminar tarea (usa removeChild o remove, parentElement)


// Función para marcar/desmarcar tarea (usa classList.add, classList.remove, classList.contains)


// Función para filtrar tareas (usa classList)


// Función para duplicar tarea (usa cloneNode)


// Función para mover tarea (usa appendChild, firstElementChild, lastElementChild)


// 3. EVENT LISTENERS
// Agregar tarea - submit (usa preventDefault)


// Marcar completada - change en checkbox


// Eliminar tarea individual - click


// Eliminar completadas - click


// Cambiar tema - click (usa classList.toggle)


// Filtros - click


// Duplicar primera - click (usa cloneNode)


// Mover primera al final - click


// 4. INICIALIZACIÓN
// Actualizar estadísticas al cargar
// Mostrar mensaje de bienvenida con innerHTML

/*
Tareas 13/10/2025
Eliminar Tarea
    Debemos añadir un listener al btnEliminar dentro de la funcion crearTarea()
Marca Tarea Completada
    Debemos añadir un listener del evento change al checkbox para añadir la clase CSS completada -> de la funcion crearTarea()
Mostrar tareas pendientes - filtro tareas con la clase CSS completada
Mostrar tareas completadas - filtro tareas que no tengan la clase CSS completada

Mostrar estadisticas tareas


*/