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
