// // Функция для проверки видимости элемента
// function isElementInViewport(el) {
//   const rect = el.getBoundingClientRect();
//   return (
//     rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.8
//   );
// }

// // Функция для обработки появления элементов
// function handleScrollAnimation() {
//   const elements = document.querySelectorAll('.fade-in');
  
//   elements.forEach(element => {
//     if (isElementInViewport(element)) {
//       element.classList.add('visible');
//     }
//   });
// }

// // Запуск при загрузке и прокрутке
// document.addEventListener('DOMContentLoaded', handleScrollAnimation);
// window.addEventListener('scroll', handleScrollAnimation);


// Современный способ с Intersection Observer
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
});

// Наблюдаем за всеми элементами с классом fade-in
document.addEventListener('DOMContentLoaded', () => {
  const elements = document.querySelectorAll('.fade-in');
  elements.forEach(el => observer.observe(el));
});



function toggleDropdown() {
  const dropdown = document.getElementById('langDropdown');
  dropdown.classList.toggle('active');
}

function changeLanguage(code) {
  // Сохраняем выбранный язык в localStorage
  localStorage.setItem('selectedLanguage', code);
  
  // Закрываем dropdown
  document.getElementById('langDropdown').classList.remove('active');
}

// При загрузке страницы восстанавливаем язык
document.addEventListener('DOMContentLoaded', function() {
  const savedLang = localStorage.getItem('selectedLanguage') || 'EN';
  const btn = document.querySelector('.lang-btn span:first-child');
  btn.textContent = savedLang;
});

// Закрывать dropdown при клике вне его
document.addEventListener('click', function(event) {
  const dropdown = document.getElementById('langDropdown');
  if (!dropdown.contains(event.target)) {
    dropdown.classList.remove('active');
  }
});






// Плавный скролл вниз при клике на кнопку
document.addEventListener('DOMContentLoaded', function() {
  const downBtn = document.querySelector('.down-btn');
  
  if (downBtn) {
    downBtn.addEventListener('click', function() {
      console.log('Button clicked!');
      
      // Проверяем ширину экрана
      const scrollDistance = window.innerWidth <= 767 ? 800 : 900;
      
      window.scrollBy({
        top: scrollDistance,
        behavior: 'smooth'
      });
    });
  } else {
    console.log('Button not found!');
  }
});