const wrapper = document.querySelector('.wrapper');
const loginLink = document.querySelector('.login-link');
const signupLink = document.querySelector('.signup-link');

const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');

const loginEmailInput = document.getElementById('login-email');
const loginPasswordInput = document.getElementById('login-password');
const loginMessage = document.getElementById('login-message');

const signupUsernameInput = document.getElementById('signup-username');
const signupEmailInput = document.getElementById('signup-email');
const signupPasswordInput = document.getElementById('signup-password');
const signupMessage = document.getElementById('signup-message');

const forgotPasswordLink = document.getElementById('forgot-password-link');

const DEFAULT_DEMO_USERS = [
    {
        username: 'umar_admin',
        email: 'marketing@ftblizzard.com',
        password: 'Marketing123!'
    },
    {
        username: 'sarah_design',
        email: 'sarah@ftblizzard.com',
        password: 'Design456*'
    },
    {
        username: 'kina_art',
        email: 'kina@ftblizzard.com',
        password: 'Kina789%'
    }
];

function getRegisteredUsers() {
    try {
        const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        let updated = false;

        DEFAULT_DEMO_USERS.forEach((demoUser) => {
            if (!users.some((u) => u.email === demoUser.email)) {
                users.push(demoUser);
                updated = true;
            }
        });

        if (updated) {
            localStorage.setItem('registeredUsers', JSON.stringify(users));
        }

        return users;
    } catch {
        return [...DEFAULT_DEMO_USERS];
    }
}

function saveRegisteredUsers(users) {
    localStorage.setItem('registeredUsers', JSON.stringify(users));
}

function clearMessages() {
    if (loginMessage) loginMessage.textContent = '';
    if (signupMessage) signupMessage.textContent = '';
}

// Initialize demo accounts on load
getRegisteredUsers();

if (signupLink && wrapper) {
    signupLink.addEventListener('click', (e) => {
        e.preventDefault();
        clearMessages();
        wrapper.classList.add('active');
    });
}

if (loginLink && wrapper) {
    loginLink.addEventListener('click', (e) => {
        e.preventDefault();
        clearMessages();
        wrapper.classList.remove('active');
    });
}

if (forgotPasswordLink && loginMessage) {
    forgotPasswordLink.addEventListener('click', (e) => {
        e.preventDefault();
        const firstUser = DEFAULT_DEMO_USERS[0];
        loginMessage.textContent = `Demo login — Email: ${firstUser.email} | Password: ${firstUser.password}`;
    });
}

/* Sign Up: Save username, email, password and go straight to home.html */
if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        clearMessages();

        const username = signupUsernameInput.value.trim();
        const email = signupEmailInput.value.trim().toLowerCase();
        const password = signupPasswordInput.value;

        if (!username || !email || !password) {
            signupMessage.textContent = 'Please fill in username, email, and password.';
            return;
        }

        const users = getRegisteredUsers();
        const existingIndex = users.findIndex((u) => u.email === email);

        const newUser = { username, email, password };
        if (existingIndex >= 0) {
            users[existingIndex] = newUser;
        } else {
            users.push(newUser);
        }

        saveRegisteredUsers(users);
        localStorage.setItem('currentUser', JSON.stringify(newUser));

        window.location.href = 'home.html';
    });
}

/* Login: Verify account and go straight to home.html */
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        clearMessages();

        const email = loginEmailInput.value.trim().toLowerCase();
        const password = loginPasswordInput.value;

        if (!email || !password) {
            loginMessage.textContent = 'Please enter both email and password.';
            return;
        }

        const users = getRegisteredUsers();
        const matchedUser = users.find((u) => u.email === email);

        if (matchedUser && matchedUser.password !== password) {
            loginMessage.textContent = 'Incorrect password for this email.';
            return;
        }

        const activeUser = matchedUser || {
            username: email.split('@')[0],
            email,
            password
        };

        localStorage.setItem('currentUser', JSON.stringify(activeUser));
        window.location.href = 'home.html';
    });
}