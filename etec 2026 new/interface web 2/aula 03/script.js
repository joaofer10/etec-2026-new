const nomePer = String(prompt('qual seu nome?'))
const nomePla = String(prompt('qual e o seu planeta de origem?'))
const vilao = confirm('você é um vilão?')

if (vilao === true) {
    // ${} = crase, faz uma interpolação
    alert(`ALERTA VERMELHO: ${nomePer} de ${nomePla} é uma ameaça nivel God!`)
}
 else {
    alert('Relatorio: ' + nomePer + ' de ' + nomePla + ' é um aliado em potencial!') 
}