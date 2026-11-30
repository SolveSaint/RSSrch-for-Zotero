function openLightbox(trigger: HTMLButtonElement, image: HTMLImageElement) {
  const dialog = document.createElement("dialog")
  dialog.className = "image-lightbox"
  dialog.setAttribute("aria-label", "Enlarged image")

  const controls = document.createElement("div")
  controls.className = "image-lightbox-controls"
  const zoom = document.createElement("button")
  zoom.type = "button"
  zoom.textContent = "Actual size"
  const close = document.createElement("button")
  close.type = "button"
  close.textContent = "Close"
  close.autofocus = true
  controls.append(zoom, close)

  const viewport = document.createElement("div")
  viewport.className = "image-lightbox-viewport"
  const enlarged = document.createElement("img")
  enlarged.src = image.currentSrc || image.src
  enlarged.alt = image.alt
  viewport.append(enlarged)
  dialog.append(controls, viewport)

  zoom.addEventListener("click", () => {
    const actualSize = viewport.classList.toggle("actual-size")
    zoom.textContent = actualSize ? "Fit to screen" : "Actual size"
    viewport.scrollTo(0, 0)
  })
  close.addEventListener("click", () => dialog.close())
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog || event.target === viewport || event.target === enlarged)
      dialog.close()
  })
  const closeOnNavigation = () => dialog.close()
  document.addEventListener("prenav", closeOnNavigation)
  dialog.addEventListener("close", () => {
    document.removeEventListener("prenav", closeOnNavigation)
    dialog.remove()
    if (trigger.isConnected) trigger.focus({ preventScroll: true })
  })

  document.body.append(dialog)
  dialog.showModal()
}

function enableImageLightboxes() {
  for (const image of document.querySelectorAll<HTMLImageElement>(".page article img")) {
    if (image.closest("a, button, .popover")) continue
    const trigger = document.createElement("button")
    trigger.type = "button"
    trigger.className = "lightbox-trigger"
    trigger.setAttribute("aria-haspopup", "dialog")
    trigger.setAttribute("aria-label", image.alt ? `Enlarge image: ${image.alt}` : "Enlarge image")
    const content = image.closest("picture") ?? image
    content.replaceWith(trigger)
    trigger.append(content)
  }
}

// Delegation also handles article buttons retained by Quartz during navigation.
document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return
  const trigger = event.target.closest<HTMLButtonElement>(".lightbox-trigger")
  const image = trigger?.querySelector("img")
  if (trigger && image) openLightbox(trigger, image)
})
document.addEventListener("nav", enableImageLightboxes)
document.addEventListener("render", enableImageLightboxes)
enableImageLightboxes()

export default ""
