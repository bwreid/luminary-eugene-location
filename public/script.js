lucide.createIcons();

// Services tab switcher
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.services-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('tab-' + tab.dataset.tab).classList.add('active');
  });
});

// Booking form
function handleBooking(e) {
  e.preventDefault();
  document.querySelector('.booking-form').style.display = 'none';
  document.getElementById('booking-success').classList.add('visible');
}

function resetBooking(e) {
  e.preventDefault();
  document.querySelector('.booking-form').style.display = 'flex';
  document.querySelector('.booking-form').reset();
  document.getElementById('booking-success').classList.remove('visible');
}

// Header shadow on scroll
window.addEventListener('scroll', () => {
  const header = document.querySelector('.site-header');
  header.style.boxShadow = window.scrollY > 10
    ? '0 2px 16px rgba(0,0,0,0.07)'
    : 'none';
});
