let btn = document.getElementById('btn-envoyer')
let statusMessage = document.getElementById('status_message')

document.getElementById('contact-form')
 .addEventListener('submit', function(event) {
   event.preventDefault()

   btn.textContent = 'Envoi en cours...'

   const serviceID = 'service_9njzqo5'
   const templateID = 'template_644u4hw'
console.log (this)
   emailjs.sendForm(serviceID, templateID, this)
    .then(() => {
      btn.textContent = 'Envoyer'
      statusMessage.textContent = "Message envoyé"
      statusMessage.style.color = "green"
    }, (err) => {
      btn.textContent = 'Envoyer'
      alert(JSON.stringify(err))
    })
})
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active')
      }
    })
  }, { threshold: 0.1 })

  document.querySelectorAll('#reveal').forEach(el => observer.observe(el))
  map.on('load', async function() {
  const image = await map.loadImage('images/avion.png')
  map.addImage('plane', image.data)
  const geojson = await maptilersdk.data.get('ced353dd-b2e6-4fa8-9072-cbe0ffa73a33')
map.addSource('airports', {
  type: 'geojson',
  data: geojson
})
map.addLayer({
  'id': 'airports',
  'type': 'symbol',
  'source': 'airports',
  'layout': {
    'icon-image': 'plane',
    'icon-size': ['*', ['get', 'scalerank'], 0.01]
  },
  'paint': {}
})
})