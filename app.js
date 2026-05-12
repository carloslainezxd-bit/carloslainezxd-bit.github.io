let imagenes = [
    {
        "url": "imagenes/68e768235681b.webp",
        "nombre": "Mantenimiento",
        "descripcion": "Es el área donde pones las manos a la obra. Aprendes la anatomía del hardware: desde ensamblar una computadora desde cero hasta diagnosticar fallos críticos. No solo se trata de limpiar polvo o cambiar piezas, sino de optimizar el rendimiento y prevenir que los sistemas colapsen, asegurando que tanto el software como el hardware trabajen en armonía."

    },
    {
        "url": "imagenes/1591035147.jpg",
        "nombre": "Producciones digitales",
        "descripcion": "En esta materia se explora el lado visual y multimedia. Aprendes a comunicar ideas a través de diseño gráfico, edición de video, modelado 3D o interfaces de usuario (UI). Es el espacio para los que quieren que la tecnología no solo funcione perfectamente, sino que también sea estética, intuitiva y emocionante de usar."

    },
    {
        "url": "imagenes/html.jpg",
        "nombre": "Desarrollo Web",
        "descripcion": "Aqui aprenderas sobre la creacion desde cero de paginas web haciendo uso de html, ademas de aprender a como estructurarlas corectamente y luego estilizarlas con css y java"

    },
    {
        "url": "imagenes/wifi-6G.jpg",
        "nombre": "Redes Informaticas",
        "descripcion": "Aquí dejas de ser un usuario de internet para convertirte en el arquitecto que lo hace posible. Aprendes cómo viajan los datos por el mundo, cómo configurar routers y switches, y cómo garantizar que la información llegue de forma rápida y segura de un punto A a un punto B. Es la ciencia de conectar dispositivos y personas."

    },
    {
        "url": "imagenes/Programacion-informatica-scaled-e1724960033513-1536x768.jpg",
        "nombre": "Programacion",
        "descripcion": "Este proyecto, es el 03 y fue desarrollado para un video de youtube. Si te gusta el contenido dale like y suscribete"

    },
    {
        "url": "imagenes/pexels-tima-miroshnichenko-6694866.jpg",
        "nombre": "Gestion Empresarial",
        "descripcion": "No basta con crear la mejor tecnología; también hay que saber cómo llevarla al mercado. Aprendes a planificar recursos, dirigir equipos y tomar decisiones basadas en datos. Es donde la informática se encuentra con la estrategia, enseñándote a liderar proyectos, gestionar presupuestos y entender cómo la innovación tecnológica puede transformar una idea en un negocio rentable y eficiente."

    },
]


let atras = document.getElementById('atras');
let adelante = document.getElementById('adelante');
let imagen = document.getElementById('img');
let puntos = document.getElementById('puntos');
let texto = document.getElementById('texto')
let actual = 0
posicionCarrusel()

atras.addEventListener('click', function(){
    actual -=1

    if (actual == -1){
        actual = imagenes.length - 1
    }

    imagen.innerHTML = ` <img class="img" src="${imagenes[actual].url}" alt="logo pagina" loading="lazy"></img>`
    texto.innerHTML = `
    <h3>${imagenes[actual].nombre}</h3>
    <p>${imagenes[actual].descripcion}</p>
    `
    posicionCarrusel()
})  
adelante.addEventListener('click', function(){
    actual +=1

    if (actual == imagenes.length){
        actual = 0
    }

    imagen.innerHTML = ` <img class="img" src="${imagenes[actual].url}" alt="logo pagina" loading="lazy"></img>`
    texto.innerHTML = `
    <h3>${imagenes[actual].nombre}</h3>
    <p>${imagenes[actual].descripcion}</p>
    `
    posicionCarrusel()
})  

function posicionCarrusel() {
    puntos.innerHTML = ""
    for (var i = 0; i <imagenes.length; i++){
        if(i == actual){
            puntos.innerHTML += '<p class="bold">.<p>'
        }
        else{
            puntos.innerHTML += '<p>.<p>'
        }
    } 
}