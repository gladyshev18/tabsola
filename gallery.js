const preview = document.querySelector('#view')
const zoom = document.querySelector('#large')
const choices = document.querySelectorAll('.choices a')
for (const choice of choices) {
  choice.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    const name = choice.getAttribute('aria-label')
    for (const item of choices) item.removeAttribute('aria-current')
    choice.setAttribute('aria-current', 'true')
    preview.src = choice.href
    preview.alt = name
    zoom.href = choice.href
    document.querySelector('#caption b').textContent = name
    document.querySelector('#caption span').textContent = choice.dataset.description
  })
}

const short = document.querySelector('#short')
if (short?.showModal) {
  const player = short.querySelector('iframe')
  document.querySelector('.watch').addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    short.showModal()
    player.src = 'https://www.youtube-nocookie.com/embed/YbJeqXil2Ts?autoplay=1&playsinline=1'
  })
  short.addEventListener('close', () => player.removeAttribute('src'))
}
