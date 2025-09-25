document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const loginBox = document.getElementById('login-box');
    const signupBox = document.getElementById('signup-box');
    const showSignupLink = document.getElementById('show-signup');
    const showLoginLink = document.getElementById('show-login');
    const mainContent = document.querySelector('.container');
    const navLinks = document.querySelector('.nav-links');
    const cartIcon = document.querySelector('.cart-icon');
    const footer = document.querySelector('footer');

    function showContent() {
        loginBox.classList.add('hidden');
        signupBox.classList.add('hidden');
        document.querySelector('.login-container').classList.add('hidden'); 
        mainContent.classList.remove('hidden');
        navLinks.classList.remove('hidden');
        cartIcon.classList.remove('hidden');
        footer.classList.remove('hidden');
    }

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        console.log('Login successful!');
        showContent();
    });

    showSignupLink.addEventListener('click', (e) => {
        e.preventDefault();
        loginBox.classList.add('hidden');
        signupBox.classList.remove('hidden');
    });

    showLoginLink.addEventListener('click', (e) => {
        e.preventDefault();
        signupBox.classList.add('hidden');
        loginBox.classList.remove('hidden');
    });
});