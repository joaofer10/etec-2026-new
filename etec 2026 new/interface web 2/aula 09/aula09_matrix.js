const titulo = document.getElementById('titulo')

titulo.innerText ='você está na matrix'

titulo.style.color = '#fff'

const areaAgentes = document.getElementById('agentes')

const dadosAgentes = [
    { nome: 'Agente Smith', foto: 'https://i.imgur.com/VysChwN.jpeg'},
    { nome: 'Agente Jones', foto: 'https://i.imgur.com/8QWv7uR.png'}
]

dadosAgentes.forEach(agente => {
    const novoCard = document.createElement('div')

    novoCard.className = 'card'

    novoCard.innerHTML = `
        <img src="${agente.foto}" alt="${agente.nome}">
        <p>${agente.nome}</p>
    `

    areaAgentes.appendChild(novoCard)
})

// atividades
// 1
titulo.innerText = 'Olá neo..'
// 2
const body = document.querySelector('body').style.backgroundColor = "#a0a0a0"
// 3
const novoP = document.createElement('p')
novoP.innerText = 'eu ja estive aqui'
document.body.appendChild(novoP)
// 4
titulo.innerHTML = "O telefone está tocando... <b>Atenda!</b>"

// desafio
// não entendi

const mensagem = prompt("Qual a mensagem do glitch?");
const paragrafoGlitch = document.createElement('p');
paragrafoGlitch.textContent = mensagem;
paragrafoGlitch.className = 'glitch';

const containerAgentes = document.getElementById('agentes');
containerAgentes.appendChild(paragrafoGlitch);



