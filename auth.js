// Authentication system for Taskish app
class AuthSystem {
    constructor() {
        this.currentUser = null;
        this.init();
    }
    
    init() {
        this.loadUserSession();
    }
    
    // Check if user is logged in
    isLoggedIn() {
        return this.currentUser !== null && localStorage.getItem('taskish_user_session') !== null;
    }
    
    // Load user session from localStorage
    loadUserSession() {
        const session = localStorage.getItem('taskish_user_session');
        if (session) {
            try {
                this.currentUser = JSON.parse(session);
                return true;
            } catch (error) {
                console.error('Error loading user session:', error);
                this.logout();
                return false;
            }
        }
        return false;
    }
    
    // Login user
    login(username, password) {
        // Get registered users from localStorage
        const users = JSON.parse(localStorage.getItem('taskish_users') || '[]');
        
        // Find user with matching credentials
        const user = users.find(u => u.username === username && u.password === password);
        
        if (user) {
            // Create session
            const sessionData = {
                username: user.username,
                email: user.email,
                loginTime: new Date().toISOString()
            };
            
            this.currentUser = sessionData;
            localStorage.setItem('taskish_user_session', JSON.stringify(sessionData));
            
            console.log('Login successful for user:', username);
            return { success: true, user: sessionData };
        } else {
            console.log('Login failed for user:', username);
            return { success: false, message: 'Invalid username or password' };
        }
    }
    
    // Register new user
    register(username, email, password) {
        const users = JSON.parse(localStorage.getItem('taskish_users') || '[]');
        
        // Check if username already exists
        if (users.find(u => u.username === username)) {
            return { success: false, message: 'Username already exists' };
        }
        
        // Check if email already exists
        if (users.find(u => u.email === email)) {
            return { success: false, message: 'Email already registered' };
        }
        
        // Add new user
        const newUser = {
            username,
            email,
            password, // In production, this should be hashed
            registeredAt: new Date().toISOString()
        };
        
        users.push(newUser);
        localStorage.setItem('taskish_users', JSON.stringify(users));
        
        console.log('Registration successful for user:', username);
        return { success: true, message: 'Registration successful' };
    }
    
    // Logout user
    logout() {
        this.currentUser = null;
        localStorage.removeItem('taskish_user_session');
        console.log('User logged out');
    }
    
    // Get current user info
    getCurrentUser() {
        return this.currentUser;
    }
    
    // Protect page - redirect to login if not authenticated
    protectPage() {
        if (!this.isLoggedIn()) {
            // Allow access only to login and signup pages
            const currentPage = window.location.pathname.toLowerCase();
            const allowedPages = ['login.html', 'signup.html'];
            
            const isAllowedPage = allowedPages.some(page => currentPage.includes(page));
            
            if (!isAllowedPage) {
                console.log('Access denied. Redirecting to login page.');
                window.location.href = 'login.html';
                return false;
            }
        }
        return true;
    }
    
    // Update login button text based on authentication status
    updateLoginButton() {
        const loginBtn = document.querySelector('.login-btn');
        if (loginBtn) {
            if (this.isLoggedIn()) {
                loginBtn.textContent = 'Logout';
                loginBtn.onclick = (e) => {
                    e.preventDefault();
                    this.logout();
                    window.location.href = 'login.html';
                };
            } else {
                loginBtn.textContent = 'Login';
                loginBtn.onclick = (e) => {
                    e.preventDefault();
                    window.location.href = 'login.html';
                };
            }
        }
    }
    
    // Disable all interactive elements except login if not authenticated
    protectInteractiveElements() {
        if (!this.isLoggedIn()) {
            const currentPage = window.location.pathname.toLowerCase();
            const isLoginPage = currentPage.includes('login.html');
            const isSignupPage = currentPage.includes('signup.html');
            
            // Don't disable elements on login and signup pages
            if (isLoginPage || isSignupPage) {
                return; // Allow all functionality on login/signup pages
            }
            
            // Disable all buttons except login on other pages
            const buttons = document.querySelectorAll('button:not(.login-btn)');
            buttons.forEach(button => {
                button.disabled = true;
                button.style.opacity = '0.5';
                button.style.cursor = 'not-allowed';
                button.title = 'Please login to use this feature';
            });
            
            // Disable all input fields on other pages
            const inputs = document.querySelectorAll('input:not([type="submit"])');
            inputs.forEach(input => {
                input.disabled = true;
                input.style.opacity = '0.5';
                input.placeholder = 'Please login to use this feature';
            });
            
            // Disable navigation links on other pages
            const navButtons = document.querySelectorAll('.side-menu button');
            navButtons.forEach(button => {
                button.onclick = (e) => {
                    e.preventDefault();
                    alert('Please login to access this feature');
                    window.location.href = 'login.html';
                };
            });
        }
    }
    
    // Show authentication status message
    showAuthMessage() {
        if (this.isLoggedIn()) {
            const user = this.getCurrentUser();
            console.log(`Welcome back, ${user.username}!`);
        }
    }
}

// Create global auth instance
window.authSystem = new AuthSystem();

// Initialize authentication on page load
document.addEventListener('DOMContentLoaded', function() {
    // Protect the page
    if (window.authSystem.protectPage()) {
        // Update UI based on authentication status
        window.authSystem.updateLoginButton();
        window.authSystem.protectInteractiveElements();
        window.authSystem.showAuthMessage();
    }
});

// Also run on window load as backup
window.addEventListener('load', function() {
    if (window.authSystem) {
        window.authSystem.updateLoginButton();
        window.authSystem.protectInteractiveElements();
    }
});
