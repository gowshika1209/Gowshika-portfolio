// Scroll to contact section when button clicked

document.getElementById('contactBtn').addEventListener('click', function() {

  document.getElementById('contact').scrollIntoView({ behavior:'smooth' });

});

// Contact form validation

document.getElementById('contactForm').addEventListener('submit', function(e){

  e.preventDefault();

  const name = document.getElementById('name').value;

  const email = document.getElementById('email').value;

  const message = document.getElementById('message').value;

  if(name && email && message){

    alert('Thank you, '+name+'! Your message has been sent.');

    this.reset();

  } else {

    alert('Please fill in all fields.');

  }

});