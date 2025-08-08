document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const errorDiv = document.getElementById('signupError');
    const successDiv = document.getElementById('signupSuccess');
    
    // Clear previous messages
    errorDiv.textContent = '';
    successDiv.textContent = '';
    
    // Validation
    if (!name || !email || !password || !confirmPassword) {
        errorDiv.textContent = 'All fields are required.';
        return;
    }
    if (password !== confirmPassword) {
        errorDiv.textContent = 'Passwords do not match.';
        return;
    }
    if (password.length < 6) {
        errorDiv.textContent = 'Password must be at least 6 characters long.';
        return;
    }
    
    // Use new authentication system if available
    if (window.authSystem) {
        const result = window.authSystem.register(name, email, password);
        if (result.success) {
            successDiv.textContent = 'Signup successful! Redirecting to login...';
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1500);
        } else {
            errorDiv.textContent = result.message;
        }
    } else {
        // Fallback to old system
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
    }
});
