const firstName = document.getElementById('first-name');
const lastName = document.getElementById('last-name');
const personalID = document.getElementById('personal-id');
const userAge = document.getElementById('age');
const userEmail = document.getElementById('email');
const cardNum = document.getElementById('card-number');
const registrationForm = document.getElementById('registration-form');

registrationForm.addEventListener('submit', (any) => {
    any.preventDefault();
    localStorage.setItem('firstName', firstName.value);
    localStorage.setItem('lastName', lastName.value);
    localStorage.setItem('personalID', personalID.value);
    localStorage.setItem('userAge', userAge.value);
    localStorage.setItem('userEmail', userEmail.value);
    localStorage.setItem('cardNum', cardNum.value);
    
    localStorage.setItem('isLoggedIn', 'true');
    window.location.href = '../dashboard/dashboard.html';
});