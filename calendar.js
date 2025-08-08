// Calendar JavaScript functionality
class TodoCalendar {
    constructor() {
        this.currentDate = new Date();
        this.today = new Date();
        this.monthNames = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];
        this.dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        this.tasks = [];
        this.init();
    }
    
    init() {
        this.loadTasks();
        this.render();
        this.bindEvents();
        console.log('Calendar initialized successfully');
    }
    
    loadTasks() {
        try {
            this.tasks = JSON.parse(localStorage.getItem('todo_tasks') || '[]');
            console.log('Loaded tasks for calendar:', this.tasks);
        } catch (error) {
            console.error('Error loading tasks:', error);
            this.tasks = [];
        }
    }
    
    bindEvents() {
        const prevBtn = document.getElementById('prevMonth');
        const nextBtn = document.getElementById('nextMonth');
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                this.currentDate.setMonth(this.currentDate.getMonth() - 1);
                this.render();
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                this.currentDate.setMonth(this.currentDate.getMonth() + 1);
                this.render();
            });
        }
        
        // Refresh calendar when tasks are updated
        window.addEventListener('storage', () => {
            this.loadTasks();
            this.render();
        });
        
        // Refresh when window gets focus (returning from other pages)
        window.addEventListener('focus', () => {
            this.loadTasks();
            this.render();
        });
    }
    
    render() {
        this.renderHeader();
        this.renderGrid();
    }
    
    renderHeader() {
        const title = document.getElementById('calendarTitle');
        if (title) {
            title.textContent = `${this.monthNames[this.currentDate.getMonth()]} ${this.currentDate.getFullYear()}`;
        }
    }
    
    renderGrid() {
        const grid = document.getElementById('calendarGrid');
        if (!grid) return;
        
        grid.innerHTML = '';
        
        // Add day headers
        this.dayNames.forEach(day => {
            const dayHeader = document.createElement('div');
            dayHeader.className = 'calendar-day-header';
            dayHeader.textContent = day;
            grid.appendChild(dayHeader);
        });
        
        // Get first day of month and calculate start date
        const firstDay = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), 1);
        const lastDay = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 0);
        const startDate = new Date(firstDay);
        startDate.setDate(startDate.getDate() - firstDay.getDay());
        
        // Generate 42 days (6 weeks)
        for (let i = 0; i < 42; i++) {
            const date = new Date(startDate);
            date.setDate(startDate.getDate() + i);
            
            const dayElement = this.createDayElement(date);
            grid.appendChild(dayElement);
        }
    }
    
    createDayElement(date) {
        const dayDiv = document.createElement('div');
        dayDiv.className = 'calendar-day';
        
        // Check if date is in current month
        if (date.getMonth() !== this.currentDate.getMonth()) {
            dayDiv.classList.add('other-month');
        }
        
        // Check if date is today
        if (this.isSameDay(date, this.today)) {
            dayDiv.classList.add('today');
        }
        
        // Add day number
        const dayNumber = document.createElement('div');
        dayNumber.className = 'day-number';
        dayNumber.textContent = date.getDate();
        dayDiv.appendChild(dayNumber);
        
        // Add tasks for this date
        this.addTasksToDay(dayDiv, date);
        
        return dayDiv;
    }
    
    addTasksToDay(dayElement, date) {
        const dateString = this.formatDate(date);
        const dayTasks = this.tasks.filter(task => {
            // Check both due_date and date fields for compatibility
            return task.due_date === dateString || task.date === dateString;
        });
        
        dayTasks.forEach(task => {
            const taskElement = document.createElement('div');
            taskElement.className = 'task-item';
            
            // Set priority styling
            if (task.priority === 'High') {
                taskElement.classList.add('high-priority');
            }
            
            // Set completion styling
            if (task.done || task.completed) {
                taskElement.classList.add('completed');
            }
            
            // Set task text (check multiple possible field names)
            const taskText = task.subject || task.title || task.task || task.name || 'Untitled Task';
            taskElement.textContent = taskText;
            
            // Add tooltip with task details
            const priority = task.priority || 'Normal';
            const status = (task.done || task.completed) ? 'Completed' : 'Pending';
            taskElement.title = `${taskText}\nPriority: ${priority}\nStatus: ${status}`;
            
            dayElement.appendChild(taskElement);
        });
    }
    
    formatDate(date) {
        // Format as YYYY-MM-DD
        return date.toISOString().split('T')[0];
    }
    
    isSameDay(date1, date2) {
        return date1.getDate() === date2.getDate() &&
               date1.getMonth() === date2.getMonth() &&
               date1.getFullYear() === date2.getFullYear();
    }
    
    // Public method to refresh calendar
    refresh() {
        this.loadTasks();
        this.render();
    }
}

// Navigation functions
function initializeCalendarNavigation() {
    // Profile button
    const profileBtn = document.getElementById('profileBtn');
    if (profileBtn) {
        profileBtn.addEventListener('click', function() {
            window.location.href = 'profile.html';
        });
    }
    
    // Home button
    const homeBtn = document.getElementById('homeBtn');
    if (homeBtn) {
        homeBtn.addEventListener('click', function() {
            window.location.href = 'index.html';
        });
    }
    
    // Calendar button (already on calendar page)
    const calendarBtn = document.getElementById('calendarBtn');
    if (calendarBtn) {
        calendarBtn.addEventListener('click', function() {
            console.log('Already on calendar page');
        });
    }
    
    // Task History button
    const historyBtn = document.getElementById('historyBtn');
    if (historyBtn) {
        historyBtn.addEventListener('click', function() {
            window.location.href = 'task-history.html';
        });
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Calendar page loaded, initializing...');
    
    // Initialize calendar
    window.todoCalendar = new TodoCalendar();
    
    // Initialize navigation
    initializeCalendarNavigation();
});

// Also initialize on window load as backup
window.addEventListener('load', function() {
    if (!window.todoCalendar) {
        console.log('Backup initialization...');
        window.todoCalendar = new TodoCalendar();
        initializeCalendarNavigation();
    }
});
