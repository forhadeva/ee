function toggle() {
    const signin = document.getElementById('signinbox');
    const signup = document.getElementById('signupbox');

    // Check computed style if inline style is empty
    const signinDisplay = signin.style.display || window.getComputedStyle(signin).display;
    const signupDisplay = signup.style.display || window.getComputedStyle(signup).display;

    signin.style.display = (signinDisplay === 'none') ? 'flex' : 'none';
    signup.style.display = (signupDisplay === 'none') ? 'flex' : 'none';
}

const toggleLogin = document.getElementById('toggleLogin');
const loginPass = document.getElementById('loginPass');

toggleLogin.addEventListener('click', function () {
    const type = loginPass.getAttribute('type') === 'password' ? 'text' : 'password';
    loginPass.setAttribute('type', type);
    this.classList.toggle('fa-eye');
    this.classList.toggle('fa-eye-slash');
});

const toggleReg = document.getElementById('toggleReg');
const regPass = document.getElementById('regPass');

toggleReg.addEventListener('click', function () {
    const type = regPass.getAttribute('type') === 'password' ? 'text' : 'password';
    regPass.setAttribute('type', type);
    this.classList.toggle('fa-eye');
    this.classList.toggle('fa-eye-slash');
});

/* Dynamic Sparkle Generator */
function createSparkle() {
    const sparkle = document.createElement('div');
    sparkle.classList.add('sparkle');

    // Random Position
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;

    // Random Size
    const size = Math.random() * 20 + 10;

    // Random Animation Duration
    const duration = Math.random() * 2 + 1;

    sparkle.style.left = `${x}px`;
    sparkle.style.top = `${y}px`;
    sparkle.style.width = `${size}px`;
    sparkle.style.height = `${size}px`;
    sparkle.style.animationDuration = `${duration}s`;

    document.querySelector('.sparkle-container').appendChild(sparkle);

    // Remove after animation
    setTimeout(() => {
        sparkle.remove();
    }, duration * 1000);
}

// Generate sparkles every 200ms
setInterval(createSparkle, 200);

const toggleRegConfirm = document.getElementById('toggleRegConfirm');
const regConfirmPass = document.getElementById('regConfirmPass');

toggleRegConfirm.addEventListener('click', function () {
    const type = regConfirmPass.getAttribute('type') === 'password' ? 'text' : 'password';
    regConfirmPass.setAttribute('type', type);
    this.classList.toggle('fa-eye');
    this.classList.toggle('fa-eye-slash');
});
