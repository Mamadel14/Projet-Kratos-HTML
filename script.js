let btn = document.getElementById('btn-envoyer');

document.getElementById('contact-form')
 .addEventListener('submit', function(event) {
   event.preventDefault();

   btn.textContent = 'Envoi en cours...';

   const serviceID = 'service_9njzqo5';
   const templateID = 'template_644u4hw';
console.log (this)
   emailjs.sendForm(serviceID, templateID, this)
    .then(() => {
      btn.textContent = 'Envoyer';
      alert('Sent!');
    }, (err) => {
      btn.textContent = 'Envoyer';
      alert(JSON.stringify(err));
    });
});