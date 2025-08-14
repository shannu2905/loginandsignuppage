// Signup form validation
document.getElementById('signupForm')?.addEventListener('submit', function (e) {
    e.preventDefault();
    
    let name = document.getElementById('name').value.trim();
    let email = document.getElementById('email').value.trim();
    let password = document.getElementById('password').value.trim();
    let confirmPassword = document.getElementById('confirmPassword').value.trim();

    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }

    alert(`Account created for ${name}`);
    window.location.href = 'login.html';
});

// Login form validation
document.getElementById('loginForm')?.addEventListener('submit', function (e) {
    e.preventDefault();

    let email = document.getElementById('loginEmail').value.trim();
    let password = document.getElementById('loginPassword').value.trim();

    if (email === "" || password === "") {
        alert('Please fill in all fields');
        return;
    }

    alert(`Logged in as ${email}`);
    window.location.href = 'index.html'; // redirect to home page
});
