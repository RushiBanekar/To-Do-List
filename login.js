document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    
    // Check if auth system is available
    if (window.authSystem) {
        // Try to find user by email first, then by username
        const users = JSON.parse(localStorage.getItem('taskish_users') || '[]');
        const userByEmail = users.find(u => u.email === email);
        const userByUsername = users.find(u => u.username === email);
        
        let loginResult;
        if (userByEmail) {
            loginResult = window.authSystem.login(userByEmail.username, password);
        } else if (userByUsername) {
            loginResult = window.authSystem.login(email, password); // email is actually username
        } else {
            loginResult = { success: false, message: 'User not found' };
        }
        
        if (loginResult.success) {
            // Show success message
            showMessage('Login successful! Redirecting...', 'success');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        } else {
            showMessage(loginResult.message || 'Invalid credentials', 'error');
        }
    } else {
        // Fallback to old system if auth system not loaded
        const users = JSON.parse(localStorage.getItem('todo_users') || '[]');
        const found = users.find(u => u.email === email && u.password === password);
        if (found) {
            localStorage.setItem('todo_loggedin', JSON.stringify(found));
            window.location.href = 'index.html';
        } else {
            showMessage('Invalid email or password', 'error');
        }
    }
});

// Function to show messages
function showMessage(message, type = 'info') {
    // Remove existing message
    const existingMsg = document.querySelector('.auth-message');
    if (existingMsg) {
        existingMsg.remove();
    }
    
    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = 'auth-message';
    messageDiv.textContent = message;
    
    // Style based on type
    const styles = {
        success: { background: '#4caf50', color: 'white' },
        error: { background: '#f44336', color: 'white' },
        info: { background: '#2196f3', color: 'white' }
    };
    
    const style = styles[type] || styles.info;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 12px 24px;
        border-radius: 6px;
        font-weight: bold;
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        background: ${style.background};
        color: ${style.color};
    `;
    
    document.body.appendChild(messageDiv);
    
    // Remove message after 4 seconds
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.parentNode.removeChild(messageDiv);
        }
    }, 4000);
}
