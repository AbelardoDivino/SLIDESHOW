let imagens = document.getElementById("slide")

const fotos = [
       'imagens/danji.jpg',
    'imagens/goju.jpg',
    'imagens/itachi.jpg',
    'imagens/luffy.jpg',
    'imagens/parasaite.jpg',
    'imagens/goku.jpg'
]

let index = 0

function trocarimagen(){
    index++
    if (index >= fotos.length) {
        index = 0
    }

    imagens.setAttribute('src', fotos[index])

}

setInterval(trocarimagen,2000);