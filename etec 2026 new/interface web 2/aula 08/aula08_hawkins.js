const mensagem = document.getElementById("mensagem-joyce")
console.log(mensagem)
mensagem.innerText = 'ESTOU AQUI'
mensagem.style.color = '#eab308'

const laboratorio = document.querySelector('#laboratorio-hawkins')
laboratorio.style.backgroundColor = 'rgba(20, 0, 0 , 0.5)'

const membrosClube = document.querySelectorAll('.membro')
console.log(membrosClube)
membrosClube.forEach((membro) => {
    console.log(`bem vindo, ${membro.innerText}`)
    membro.innerText += ' (Presente)'
    membro.style.color = '#818cf8'
})

const titulo = document.getElementById('titulo')
titulo.innerText = 'Portal Aberto'

const membro = document.getElementsByClassName('.membro')
const tam = membro.length
console.log(tam)

const monstro1 = laboratorio.querySelector('.monstro').innerText
console.log(monstro1)
alert(`monstro ${monstro1} apareceu`)

let alvo = prompt('com quem você quer se comunicar')

const alvoEx = document.getElementById(alvo)

if (alvoEx != null) {
    alvoEx.innerText('Estou aqui')
}
else{
    alert('contato não encontrado no mundo invertido')
}




