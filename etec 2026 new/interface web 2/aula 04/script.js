let forIni = Number(prompt('qual é a força do navio inimigo(0 a 10)'))
let numIni = Number(prompt('qual o numero de tripulantes inimigos'))
const mar = confirm('o mar está calmo?')
const forAli = 8

if ((forAli > forIni && numIni < 50) || mar === true) {
    let podemosVencer = true
    console.log(`Podemos vencer: ${podemosVencer}`)
}
else{
    let podemosVencer = false
    console.log(`Podemos vencer: ${podemosVencer}`)
}