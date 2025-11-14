const navIcon = document.querySelector('.nav-icon');
const popUp = document.querySelector('.pop-up');

navIcon.addEventListener('click', () =>{
  // Toggle visibility of hidden content
    popUp.classList.toggle('active');

    if (popUp.classList.contains('active')){
      navIcon.innerHTML = '&times;'; //x
    } else {
      navIcon.innerHTML = '&#9776;'; // ☰
    }
});