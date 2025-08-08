document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const users = JSON.parse(localStorage.getItem('todo_users') || '[]');
    const found = users.find(u => u.email === email && u.password === password);
    if (found) {
        localStorage.setItem('todo_loggedin', JSON.stringify(found));
        window.location.href = 'index.html';
    } else {
        alert('Invalid email or password.');
    }
});
