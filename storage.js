// storage.js - Save and load user input
window.saveBirthInput = function(day, month, year) {
  localStorage.setItem('birthDay', day);
  localStorage.setItem('birthMonth', month);
  localStorage.setItem('birthYear', year);
};
window.loadBirthInput = function() {
  return {
    day: localStorage.getItem('birthDay') || '',
    month: localStorage.getItem('birthMonth') || '',
    year: localStorage.getItem('birthYear') || ''
  };
};
