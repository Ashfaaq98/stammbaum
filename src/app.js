// Main Application Controller

const App = {
    currentView: 'dashboard',

    // Initialize the application
    init() {
        console.log('Initializing Stammbaum...');

        // Initialize storage
        StorageManager.init();

        // Initialize theme
        this.initTheme();

        // Set up navigation
        this.setupNavigation();

        // Set up toolbar buttons
        this.setupToolbar();

        // Load initial view
        this.navigate('dashboard');

        console.log('Stammbaum initialized successfully');
    },

    // Initialize theme from local storage
    initTheme() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'light') {
            document.body.classList.add('light-mode');
            this.updateThemeIcon(true);
        } else {
            this.updateThemeIcon(false);
        }
    },

    // Toggle between light and dark mode
    toggleTheme() {
        const isLight = document.body.classList.toggle('light-mode');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
        this.updateThemeIcon(isLight);
    },

    // Update theme toggle icon
    updateThemeIcon(isLight) {
        const icon = document.getElementById('theme-icon');
        if (icon) {
            icon.textContent = isLight ? '☀️' : '🌙';
        }
    },

    // Set up navigation listeners
    setupNavigation() {
        const navItems = document.querySelectorAll('.nav-item');

        navItems.forEach(item => {
            item.addEventListener('click', () => {
                const view = item.getAttribute('data-view');
                this.navigate(view);
            });
        });
    },

    // Set up toolbar button listeners
    setupToolbar() {
        const addPersonBtn = document.getElementById('add-person-btn');
        const loadDemoBtn = document.getElementById('load-demo-btn');
        const themeToggleBtn = document.getElementById('theme-toggle-btn');

        if (addPersonBtn) {
            addPersonBtn.addEventListener('click', () => {
                PersonForm.showAddForm();
            });
        }

        if (themeToggleBtn) {
            themeToggleBtn.addEventListener('click', () => {
                this.toggleTheme();
            });
        }

        if (loadDemoBtn) {
            loadDemoBtn.addEventListener('click', () => {
                if (StorageManager.getAllPersons().length > 0) {
                    Modal.confirm(
                        'Load Demo Data',
                        'This will replace all existing data. Are you sure?',
                        () => {
                            loadDemoData();
                            this.navigate(this.currentView);
                        }
                    );
                } else {
                    loadDemoData();
                    this.navigate(this.currentView);
                }
            });
        }
    },

    // Navigate to a view
    navigate(view, param = null) {
        this.currentView = view;

        // Update active nav item
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('data-view') === view) {
                item.classList.add('active');
            }
        });

        // Update toolbar title
        const titles = {
            dashboard: 'Dashboard',
            people: 'People',
            tree: 'Family Tree',
            person: 'Person Details'
        };

        const toolbarTitle = document.getElementById('toolbar-title');
        if (toolbarTitle) {
            toolbarTitle.textContent = titles[view] || 'Stammbaum';
        }

        // Render the appropriate view
        const content = document.getElementById('content');
        let html = '';

        switch (view) {
            case 'dashboard':
                html = DashboardView.render();
                break;
            case 'people':
                html = PeopleListView.render();
                break;
            case 'tree':
                html = TreeView.render();
                break;
            case 'person':
                if (param) {
                    html = PersonDetailView.render(param);
                } else {
                    html = '<div class="empty-state"><h3>Person not found</h3></div>';
                }
                break;
            default:
                html = DashboardView.render();
        }

        content.innerHTML = html;

        // Call afterRender if available
        switch (view) {
            case 'people':
                if (PeopleListView.afterRender) {
                    PeopleListView.afterRender();
                }
                break;
            case 'tree':
                if (TreeView.afterRender) {
                    TreeView.afterRender();
                }
                break;
        }

        // Scroll to top
        content.scrollTop = 0;
    }
};

// Initialize app when DOM is loaded
window.addEventListener('DOMContentLoaded', () => {
    App.init();
});
