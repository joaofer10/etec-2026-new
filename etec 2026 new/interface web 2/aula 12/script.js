const btnPortal = document.getElementById('btn-portal')
const loader = document.getElementById('loader')
const areaResultado = document.getElementById('resultado-api')



btnPortal.addEventListener('click', async()=>{

    areaResultado.innerHTML = ""
    loader.classList.remove('hidden')

    try {
        const idAleatorio = Math.floor(Math.random() * 826) + 1
        const resposta = await fetch(`https://rickandmortyapi.com/api/character/${idAleatorio}`)
        const dados = await resposta.json()
        const test = resposta[idAleatorio]

        loader.classList.add('hidden')

        for (i  = 0; i < 8; i++) {
            test.forEach((card, i) => {
            areaResultado.innerHTML = `
                <div class="char-card">
                    <img src="${card.image}" alt="${card.name}"
                        <div class="char-info">
                            <h3 class="font-bold text-x1 text-lime-400">${card.name}</h3>
                            <p class="text-sm text-slate-300">Status: ${card.status}</p>
                            <p class="text-sm text-slate-300">Espécie: ${card.species}</p>
                        </div>
                </div>
            `
        console.log(card[i])
        })}
     } catch(erro){
        loader.classList.add('hidden')
        areaResultado.innerHTML = '<p class="text-red-500">Erro no portal. Tente novamente!</p>'
        console.error(erro)
    }
})

