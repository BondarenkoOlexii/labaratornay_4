/* Прості кнопки розкладу: при натисканні вони підсвічуються. */

// 1. Дні: активною стає лише та кнопка, яку натиснули
var dayButtons = document.querySelectorAll('#dayTabs .chip');

dayButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    dayButtons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    button.setAttribute('aria-pressed', 'true');
  });
});

// 2. Час сеансу: обирається один сеанс; повторне натискання знімає вибір
var timeButtons = document.querySelectorAll('.time-chip');

timeButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    var wasPressed = button.getAttribute('aria-pressed') === 'true';
    timeButtons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    if (!wasPressed) { button.setAttribute('aria-pressed', 'true'); }
  });
});
