// Sem JavaScript a página continua inteira: os vídeos ficam com os controles do navegador.
const comSom = [...document.querySelectorAll('.tela video')]

for (const video of comSom) {
  const botao = document.createElement('button')
  botao.type = 'button'
  botao.className = 'tocar'
  botao.setAttribute('aria-label', `Tocar: ${video.dataset.nome}`)
  botao.append(document.createElement('span'))
  video.controls = false
  video.parentElement.append(botao)
  botao.addEventListener('click', () => video.play())
  // Só um vídeo com som por vez.
  video.addEventListener('play', () => {
    botao.hidden = true
    video.controls = true
    for (const outro of comSom) if (outro !== video) outro.pause()
  })
}

// Os trechos mudos da abertura só rodam enquanto aparecem, e ficam parados para quem pede menos movimento.
const semMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches
const vigia = new IntersectionObserver((itens) => {
  for (const { target, isIntersecting } of itens) {
    if (isIntersecting && !semMovimento) target.play().catch(() => {})
    else target.pause()
  }
})
for (const video of document.querySelectorAll('.leque video')) vigia.observe(video)
