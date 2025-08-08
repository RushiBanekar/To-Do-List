// Task History JavaScript functionality

// Function to show success message
function showSuccessMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'success-message';
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4caf50;
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        font-weight: bold;
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(messageDiv);
    
    // Remove message after 3 seconds
    setTimeout(() => {
        messageDiv.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.parentNode.removeChild(messageDiv);
            }
        }, 300);
    }, 3000);
}

// Save Tasks button functionality
function handleSaveTasksClick(event) {
    event.preventDefault();
    event.stopPropagation();
    
    console.log('Save Tasks button clicked!'); // Debug log
    const tasks = JSON.parse(localStorage.getItem('todo_tasks') || '[]');
    console.log('Current tasks:', tasks); // Debug log
    const today = new Date();
    const dateString = today.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    // Create a snapshot of current tasks
    const taskSnapshot = {
        date: dateString,
        timestamp: today.toISOString(),
        tasks: tasks.map(task => ({
            ...task,
            status: task.completed ? 'completed' : (task.date < today.toISOString().split('T')[0] ? 'overdue' : 'pending')
        }))
    };
    
    // Save to task history
    let taskHistory;
    try {
        taskHistory = JSON.parse(localStorage.getItem('task_history') || '[]');
        // Ensure taskHistory is an array
        if (!Array.isArray(taskHistory)) {
            console.warn('Task history was not an array, resetting to empty array');
            taskHistory = [];
        }
    } catch (error) {
        console.error('Error parsing task history, resetting to empty array:', error);
        taskHistory = [];
    }
    
    // Remove existing entry for today if it exists
    taskHistory = taskHistory.filter(entry => entry.date !== dateString);
    
    // Add new entry
    taskHistory.unshift(taskSnapshot);
    
    // Keep only last 50 entries
    if (taskHistory.length > 50) {
        taskHistory = taskHistory.slice(0, 50);
    }
    
    localStorage.setItem('task_history', JSON.stringify(taskHistory));
    console.log('Task history saved:', taskHistory); // Debug log
    
    // Show success message
    showSuccessMessage('Saved!');
}

// Initialize Save Tasks button functionality
function initializeSaveTasksButton() {
    // Only initialize if we're on a page that should have the Save Tasks button
    // Check both the button existence and the current page
    if (!document.getElementById('saveTasksBtn') || 
        window.location.pathname.includes('calendar.html') ||
        window.location.pathname.includes('profile.html') ||
        window.location.pathname.includes('task-history.html')) {
        return; // Exit silently if button doesn't exist or we're on wrong page
    }
    
    // Wait a bit to ensure DOM is fully loaded
    setTimeout(() => {
        const saveBtn = document.getElementById('saveTasksBtn');
        
        if (saveBtn) {
            // Remove any existing event listeners
            saveBtn.onclick = null;
            saveBtn.removeEventListener('click', handleSaveTasksClick);
            
            // Add event listener with multiple methods
            saveBtn.addEventListener('click', handleSaveTasksClick, true);
            saveBtn.onclick = handleSaveTasksClick;
            
            // Ensure button is clickable (fix CSS issues)
            saveBtn.style.pointerEvents = 'auto';
            saveBtn.style.zIndex = '100';
            saveBtn.style.position = 'relative';
            
            console.log('Save Tasks button initialized successfully');
        }
    }, 100);
}

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeSaveTasksButton);
} else {
    initializeSaveTasksButton();
}

// Also initialize on window load as backup
window.addEventListener('load', initializeSaveTasksButton);
