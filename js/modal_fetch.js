document.addEventListener('DOMContentLoaded', function() {
  const buttons = document.querySelectorAll('.modal-button');
  buttons.forEach(button => {
  button.addEventListener('click', function() {
  const modalId = button.textContent.trim();
  const modal = document.getElementById(modalId);
  if (modal) {
  modal.style.display = 'flex';
  modal.classList.add('show');  // Add the 'show' class to animate the modal
  modal.classList.remove('hide');
  }
  });
  });
  
  const closeButtons = document.querySelectorAll('.closer');
  closeButtons.forEach(button => {
  button.addEventListener('click', function() {
  const modal = button.closest('.modal-container');
  if (modal) {
  modal.classList.add('hide');  // Start the fade-out animation
  modal.classList.remove('show');
  // Use setTimeout to hide the modal after the animation completes
  setTimeout(() => {
  modal.style.display = 'none';
  }, 700); // Match the transition duration (0.3s = 300ms)
  }
  });
  });
  });
  
  document.addEventListener('DOMContentLoaded', function() {
  document.body.addEventListener('click', function(event) {
  if (event.target.classList.contains('modal-button'))
   {
  const modalId = event.target.textContent.trim();
  const modal = document.getElementById(modalId);
  if (modal) {
  modal.style.display = 'flex';
  modal.classList.add('show');  // Add the 'show' class to animate the modal
  modal.classList.remove('hide');
  }
  }
  if (event.target.classList.contains('closer')) {
  const modal = event.target.closest('.modal-container');
  if (modal) {
  modal.classList.add('hide');  // Start the fade-out animation
  modal.classList.remove('show');
  // Use setTimeout to hide the modal after the animation completes
  setTimeout(() => {
  modal.style.display = 'none';
  }, 700); // Match the transition duration (0.3s = 300ms)
  }
  }
  });
  });