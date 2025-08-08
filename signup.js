document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const errorDiv = document.getElementById('signupError');
    const successDiv = document.getElementById('signupSuccess');
    errorDiv.textContent = '';
    successDiv.textContent = '';
    if (!name || !email || !password || !confirmPassword) {
        errorDiv.textContent = 'All fields are required.';
        return;
    }
    if (password !== confirmPassword) {
        errorDiv.textContent = 'Passwords do not match.';
        return;
    }
    let users = JSON.parse(localStorage.getItem('todo_users') || '[]');
    if (users.find(u => u.email === email)) {
        errorDiv.textContent = 'Email already registered.';
        return;
    }
    users.push({ name, email, password });
    localStorage.setItem('todo_users', JSON.stringify(users));
    successDiv.textContent = 'Signup successful! Redirecting to login...';
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1500);
});
