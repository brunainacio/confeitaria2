function criarItemCardapio(titulo, descricao, foto) {
    const divItemCardapio = document.createElement('div')
    divItemCardapio.className = 'item-cardapio'

    const h3Titulo = document.createElement('h3')
    h3Titulo.textContent = titulo

    const pDescricao = document.createElement('p')
    pDescricao.textContent = descricao
    pDescricao.className = 'descricao'

    const img = document.createElement('img')
    img.src = foto
    img.className = 'img-item'

    const divC = document.getElementById('cardapio')

    divItemCardapio.appendChild(h3Titulo)
    divItemCardapio.appendChild(pDescricao)
    divItemCardapio.appendChild(img)

    divC.appendChild(divItemCardapio)
}

criarItemCardapio(
    'Bolo de Morango',
    'O nosso clássico Bolo da Casa de Morango é feito com massa fofinha, recheio cremoso e muitos morangos frescos. Um doce simples, tradicional e impossível de resistir',
    'https://i.pinimg.com/1200x/db/ce/01/dbce014ff72b5b634cd053f8054e2bae.jpg'
)