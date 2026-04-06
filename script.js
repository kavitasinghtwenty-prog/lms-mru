/**
 * NexGen Library Management System - Professional Edition
 * Fully responsive, optimized UX/UI, 100% Vanilla JavaScript.
 */

const app = {
    // --- State Management ---
    state: {
        users: [],
        books: [],
        currentUser: null,
        isAdmin: false,
        theme: 'dark'
    },

    // --- Initialization & Boot Sequence ---
    init() {
        this.initializeTheme();
        this.loadStorageData();
        this.setupEventListeners();

        // Premium artificial loading sequence
        setTimeout(() => {
            document.getElementById('loader').classList.remove('active');
            document.getElementById('app').classList.remove('hidden');
            this.handleSessionRouting();
        }, 800);
    },

    initializeTheme() {
        // Load saved theme from storage
        const savedTheme = localStorage.getItem('lms_pro_theme') || 'dark';
        this.state.theme = savedTheme;

        if (savedTheme === 'light') {
            document.documentElement.setAttribute('data-theme', 'light');
            document.getElementById('theme-icon-sun').classList.add('hidden');
            document.getElementById('theme-icon-moon').classList.remove('hidden');
        } else {
            document.documentElement.removeAttribute('data-theme');
            document.getElementById('theme-icon-sun').classList.remove('hidden');
            document.getElementById('theme-icon-moon').classList.add('hidden');
        }
    },

    toggleTheme() {
        const isDark = this.state.theme === 'dark';
        this.state.theme = isDark ? 'light' : 'dark';
        localStorage.setItem('lms_pro_theme', this.state.theme);

        if (this.state.theme === 'light') {
            document.documentElement.setAttribute('data-theme', 'light');
            document.getElementById('theme-icon-sun').classList.add('hidden');
            document.getElementById('theme-icon-moon').classList.remove('hidden');
        } else {
            document.documentElement.removeAttribute('data-theme');
            document.getElementById('theme-icon-sun').classList.remove('hidden');
            document.getElementById('theme-icon-moon').classList.add('hidden');
        }
    },

    loadStorageData() {
        try {
            const users = localStorage.getItem('lms_pro_users');
            const books = localStorage.getItem('lms_pro_books');

            this.state.users = users ? JSON.parse(users) : this.seedInitialUsers();
            this.state.books = books ? JSON.parse(books) : this.seedInitialBooks();
        } catch (e) {
            console.error('Local Storage Error:', e);
            this.showToast('Failed to load local data.', 'error');
        }
    },

    // --- Data Seeders & Storage Helpers ---
    seedInitialUsers() {
        const demoUser = [{ username: 'john_doe', password: 'password123', joined: new Date().toISOString() }];
        localStorage.setItem('lms_pro_users', JSON.stringify(demoUser));
        return demoUser;
    },

    seedInitialBooks() {
        const demoBooks = [
            { id: this.generateId(), title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', category: 'Fiction', isAvailable: true, borrower: null, borrowDate: null, dueDate: null },
            { id: this.generateId(), title: 'To Kill a Mockingbird', author: 'Harper Lee', category: 'Fiction', isAvailable: true, borrower: null, borrowDate: null, dueDate: null },
            { id: this.generateId(), title: '1984', author: 'George Orwell', category: 'Sci-Fi', isAvailable: false, borrower: 'john_doe', borrowDate: new Date().toISOString(), dueDate: new Date(Date.now() + 86400000 * 5).toISOString() }, // Due in 5 days
            { id: this.generateId(), title: 'Pride and Prejudice', author: 'Jane Austen', category: 'Romance', isAvailable: true, borrower: null, borrowDate: null, dueDate: null }
        ];
        localStorage.setItem('lms_pro_books', JSON.stringify(demoBooks));
        return demoBooks;
    },

    saveUsers() { localStorage.setItem('lms_pro_users', JSON.stringify(this.state.users)); },
    saveBooks() { localStorage.setItem('lms_pro_books', JSON.stringify(this.state.books)); },

    // --- Core Architecture & Routing ---
    handleSessionRouting() {
        // Enforce min date explicitly
        document.getElementById('borrow-deadline').setAttribute('min', new Date().toISOString().split('T')[0]);

        const sessionUser = localStorage.getItem('lms_pro_session_user');
        const sessionAdmin = localStorage.getItem('lms_pro_session_admin');

        if (sessionAdmin === 'true') {
            this.state.isAdmin = true;
            this.navigateTo('admin-dashboard-page');
            this.switchAdminView('dashboard', document.querySelector('.nav-btn[onclick*="dashboard"]'));
        } else if (sessionUser) {
            this.state.currentUser = sessionUser;
            this.navigateTo('user-dashboard-page');
            this.switchUserView('browse', document.querySelector('.nav-btn[onclick*="browse"]'));
        }
    },

    navigateTo(pageId) {
        document.querySelectorAll('.page').forEach(p => p.classList.add('hidden', 'active'));
        const target = document.getElementById(pageId);
        if (target) {
            target.classList.remove('hidden');
            target.classList.add('active'); // Trigger CSS animations
        }
    },

    // --- Helpers & Utilities ---
    generateId() { return Math.random().toString(36).substr(2, 9); },

    setBtnLoading(btnId, isLoading, defaultText = '') {
        const btn = document.getElementById(btnId);
        if (!btn) return;

        if (isLoading) {
            btn.classList.add('loading');
        } else {
            btn.classList.remove('loading');
        }
    },

    setupEventListeners() {
        // Close dropdowns if clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.user-dropdown')) {
                document.querySelectorAll('.dropdown-menu').forEach(menu => menu.classList.add('hidden'));
            }
        });
    },

    // --- UI/UX Components ---
    showToast(title, type = 'info', description = '') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;

        let iconSvg = '';
        if (type === 'success') iconSvg = '<svg width="24" height="24" fill="none" class="shrink-0" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>';
        else if (type === 'error') iconSvg = '<svg width="24" height="24" fill="none" class="shrink-0" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>';
        else if (type === 'warning') iconSvg = '<svg width="24" height="24" fill="none" class="shrink-0" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" x2="12" y1="9" y2="13"/><line x1="12" x2="12.01" y1="17" y2="17"/></svg>';
        else iconSvg = '<svg width="24" height="24" fill="none" class="shrink-0" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>';

        toast.innerHTML = `
            <div class="mt-1">${iconSvg}</div>
            <div>
                <p class="text-sm font-bold m-0">${title}</p>
                ${description ? `<p class="text-xs text-muted mt-1 m-0">${description}</p>` : ''}
            </div>
        `;
        container.appendChild(toast);

        setTimeout(() => toast.classList.add('active'), 10);
        setTimeout(() => {
            toast.classList.remove('active');
            setTimeout(() => toast.remove(), 400);
        }, 4000);
    },

    togglePassword(inputId, btn) {
        const input = document.getElementById(inputId);
        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';
        btn.innerHTML = isPassword
            ? '<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg>'
            : '<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
    },

    toggleSidebar() {
        const sidebar = document.querySelector('.sidebar');
        sidebar.style.display = sidebar.style.display === 'flex' ? 'none' : 'flex';
    },

    toggleDropdown(dropdownId) {
        // Close others
        document.querySelectorAll('.dropdown-menu').forEach(menu => {
            if (menu.id !== dropdownId) menu.classList.add('hidden');
        });
        const d = document.getElementById(dropdownId);
        if (d) d.classList.toggle('hidden');
    },

    // --- Authentication Flow ---
    switchAuthTab(tab, btn) {
        if (!btn) return;
        document.querySelectorAll('.tab-btn').forEach(b => {
            b.classList.remove('active', 'text-white', 'bg-white/10', 'shadow-sm');
            b.classList.add('text-muted');
        });
        btn.classList.add('active', 'text-white', 'bg-white/10', 'shadow-sm');
        btn.classList.remove('text-muted');

        document.getElementById('user-login-form').classList.toggle('hidden', tab !== 'login');
        document.getElementById('user-signup-form').classList.toggle('hidden', tab !== 'signup');
    },

    loginAdmin(e) {
        e.preventDefault();
        this.setBtnLoading('admin-login-btn', true);

        const user = document.getElementById('admin-username').value;
        const pass = document.getElementById('admin-password').value;

        setTimeout(() => { // Artificially delay for premium loader feel
            if (user === 'admin' && pass === 'admin123') {
                this.state.isAdmin = true;
                localStorage.setItem('lms_pro_session_admin', 'true');
                e.target.reset();
                this.showToast('Authentication Successful', 'success');
                this.navigateTo('admin-dashboard-page');
                this.switchAdminView('dashboard');
            } else {
                this.showToast('Invalid credentials', 'error', 'Please check your admin credentials and try again.');
            }
            this.setBtnLoading('admin-login-btn', false);
        }, 800);
    },

    loginUser(e) {
        e.preventDefault();
        this.setBtnLoading('user-login-btn', true);

        const user = document.getElementById('login-username').value.trim();
        const pass = document.getElementById('login-password').value;

        setTimeout(() => {
            const found = this.state.users.find(u => u.username === user && u.password === pass);
            if (found) {
                this.state.currentUser = user;
                localStorage.setItem('lms_pro_session_user', user);
                e.target.reset();
                this.showToast(`Welcome back, ${user}`, 'success');
                this.navigateTo('user-dashboard-page');
                this.switchUserView('browse');
            } else {
                this.showToast('Authentication Failed', 'error', 'Incorrect username or password.');
            }
            this.setBtnLoading('user-login-btn', false);
        }, 800);
    },

    signupUser(e) {
        e.preventDefault();
        this.setBtnLoading('user-signup-btn', true);

        const user = document.getElementById('signup-username').value.trim();
        const pass = document.getElementById('signup-password').value;

        setTimeout(() => {
            if (this.state.users.find(u => u.username === user)) {
                this.showToast('Username Taken', 'warning', 'Please choose a different username.');
                this.setBtnLoading('user-signup-btn', false);
                return;
            }

            this.state.users.push({ username: user, password: pass, joined: new Date().toISOString() });
            this.saveUsers();
            e.target.reset();
            this.showToast('Account Created!', 'success', 'You can now sign in with your new credentials.');
            this.switchAuthTab('login', document.querySelector('.tab-btn[onclick*="login"]'));
            this.setBtnLoading('user-signup-btn', false);
        }, 800);
    },

    logout() {
        document.querySelectorAll('.dropdown-menu').forEach(m => m.classList.add('hidden'));
        document.getElementById('loader').classList.add('active');

        setTimeout(() => {
            this.state.isAdmin = false;
            this.state.currentUser = null;
            localStorage.removeItem('lms_pro_session_admin');
            localStorage.removeItem('lms_pro_session_user');

            document.getElementById('loader').classList.remove('active');
            this.navigateTo('landing-page');
            this.showToast('Logged out successfully', 'info');
        }, 600);
    },

    // --- Admin Operations ---
    switchAdminView(view, btn = null) {
        if (!btn) btn = document.querySelector(`.nav-btn[onclick*="${view}"]`);
        if (btn) {
            document.querySelectorAll('#admin-dashboard-page .nav-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        }

        document.querySelectorAll('#admin-dashboard-page .view-content').forEach(v => v.classList.add('hidden'));
        const targetView = document.getElementById(`admin-view-${view}`);
        if (targetView) {
            targetView.classList.remove('hidden');
            // Force reflow
            void targetView.offsetWidth;
        }

        document.getElementById('admin-topbar-title').textContent = {
            'dashboard': 'Overview Dashboard', 'books': 'Library Inventory', 'users': 'Registered Users', 'borrowed': 'Issued Books Log'
        }[view];

        // Call proper render method
        if (view === 'dashboard') this.renderAdminDashboard();
        else if (view === 'books') this.renderAdminBooks(document.getElementById('admin-search-book')?.value || '', document.getElementById('admin-category-filter')?.value || '');
        else if (view === 'users') this.renderAdminUsers();
        else if (view === 'borrowed') this.renderAdminIssued();
    },

    clickAdminNav(view) { this.switchAdminView(view); },

    renderAdminDashboard() {
        document.getElementById('stat-total-books').textContent = this.state.books.length;
        document.getElementById('stat-borrowed-books').textContent = this.state.books.filter(b => !b.isAvailable).length;
        document.getElementById('stat-available-books').textContent = this.state.books.filter(b => b.isAvailable).length;
    },

    renderAdminBooks(query = '', categoryFilter = '') {
        const tbody = document.getElementById('admin-books-list');
        const emptyState = document.getElementById('admin-books-empty');
        const tableCont = tbody.closest('.table-container');
        tbody.innerHTML = '';

        const filterBooks = this.state.books.filter(b => {
            const matchQuery = !query || b.title.toLowerCase().includes(query.toLowerCase()) || b.author.toLowerCase().includes(query.toLowerCase()) || (b.category && b.category.toLowerCase().includes(query.toLowerCase()));
            const matchCat = !categoryFilter || b.category === categoryFilter;
            return matchQuery && matchCat;
        });

        const table = tbody.closest('table');
        if (filterBooks.length === 0) {
            table.classList.add('hidden');
            emptyState.classList.remove('hidden');
            return;
        }

        table.classList.remove('hidden');
        emptyState.classList.add('hidden');

        filterBooks.forEach(b => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td class="px-6 py-4">
                    <p class="font-bold text-white mb-1 truncate max-w-xs">${b.title}</p>
                    <div class="flex align-center gap-2">
                        <p class="text-xs text-muted truncate m-0">${b.author}</p>
                        ${b.category ? `<span class="category-badge">${b.category}</span>` : ''}
                    </div>
                </td>
                <td class="px-6 py-4">
                    <span class="book-status-badge ${b.isAvailable ? 'bg-success/10' : 'bg-warning/10'}">
                        ${b.isAvailable ? 'Available' : 'Issued'}
                    </span>
                </td>
                <td class="px-6 py-4 text-right">
                    <div class="flex justify-end gap-2">
                        <button class="btn bg-primary/10 text-primary w-8 h-8 rounded-lg flex-center border border-primary/20 hover-bg-primary hover-text-white transition-all" onclick="app.openBookModal('${b.id}')" title="Edit Book">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                        </button>
                        <button class="btn bg-danger/10 text-danger w-8 h-8 rounded-lg flex-center border border-danger/20 hover-bg-danger hover-text-white transition-all" onclick="app.deleteBook('${b.id}')" title="Delete Book">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                        </button>
                    </div>
                </td>
            `;
            tbody.appendChild(tr);
        });
    },

    searchAdminBooks() { this.renderAdminBooks(document.getElementById('admin-search-book').value, document.getElementById('admin-category-filter').value); },

    renderAdminUsers() {
        const tbody = document.getElementById('admin-users-list');
        const emptyState = document.getElementById('admin-users-empty');
        const table = tbody.closest('table');
        tbody.innerHTML = '';

        if (this.state.users.length === 0) {
            table.classList.add('hidden');
            emptyState.classList.remove('hidden');
            return;
        }

        table.classList.remove('hidden');
        emptyState.classList.add('hidden');

        this.state.users.forEach(u => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td class="px-6 py-4 flex align-center gap-3">
                    <div class="w-10 h-10 rounded-full bg-gradient-primary flex-center text-pure-white font-bold uppercase shrink-0">${u.username.substring(0, 2)}</div>
                    <div>
                        <p class="font-bold text-white mb-0">${u.username}</p>
                        <p class="text-xs text-primary">Member</p>
                    </div>
                </td>
                <td class="px-6 py-4 text-right text-muted text-sm font-semibold">
                    ${new Date(u.joined || Date.now()).toLocaleDateString()}
                </td>
            `;
            tbody.appendChild(tr);
        });
    },

    renderAdminIssued() {
        const tbody = document.getElementById('admin-issued-list');
        const emptyState = document.getElementById('admin-issued-empty');
        const table = tbody.closest('table');
        tbody.innerHTML = '';

        const issued = this.state.books.filter(b => !b.isAvailable);

        if (issued.length === 0) {
            table.classList.add('hidden');
            emptyState.classList.remove('hidden');
            return;
        }

        table.classList.remove('hidden');
        emptyState.classList.add('hidden');

        issued.forEach(b => {
            const dueDate = new Date(b.dueDate);
            const isOverdue = dueDate < new Date();

            const tr = document.createElement('tr');
            tr.innerHTML = `
                 <td class="px-6 py-4">
                     <p class="font-bold text-white mb-0 truncate max-w-xs">${b.title}</p>
                 </td>
                 <td class="px-6 py-4 font-semibold text-primary-light">${b.borrower}</td>
                 <td class="px-6 py-4 text-xs text-muted">${new Date(b.borrowDate).toLocaleDateString()}</td>
                 <td class="px-6 py-4 text-xs font-bold ${isOverdue ? 'text-danger' : 'text-white'}">${dueDate.toLocaleDateString()}</td>
                 <td class="px-6 py-4">
                    <span class="book-status-badge ${isOverdue ? 'bg-danger/10' : 'bg-primary/10'}">${isOverdue ? 'Overdue' : 'Active'}</span>
                 </td>
             `;
            tbody.appendChild(tr);
        });
    },

    // --- Book Feature Modals (Admin) ---
    openBookModal(id = null) {
        document.getElementById('book-form').reset();

        const isEdit = id !== null;
        document.getElementById('book-id').value = id || '';
        document.getElementById('book-modal-title').textContent = isEdit ? 'Edit Book Details' : 'Add New Book';

        if (isEdit) {
            const book = this.state.books.find(b => b.id === id);
            if (book) {
                document.getElementById('book-title').value = book.title;
                document.getElementById('book-author').value = book.author;
                document.getElementById('book-category').value = book.category || '';
            }
        } else {
            document.getElementById('book-category').value = '';
        }

        this.openModal('book-modal');
    },

    saveBook(e) {
        e.preventDefault();
        this.setBtnLoading('save-book-btn', true);

        const id = document.getElementById('book-id').value;
        const title = document.getElementById('book-title').value.trim();
        const author = document.getElementById('book-author').value.trim();
        const category = document.getElementById('book-category').value;

        setTimeout(() => { // Artificially delay for UI polish
            if (id) {
                // Update
                const book = this.state.books.find(b => b.id === id);
                if (book) {
                    book.title = title; book.author = author; book.category = category;
                    this.showToast('Book Updated', 'success', 'Changes saved successfully.');
                }
            } else {
                // Create
                this.state.books.push({
                    id: this.generateId(), title, author, category, isAvailable: true, borrower: null, borrowDate: null, dueDate: null
                });
                this.showToast('Book Added', 'success', 'New book added to the inventory.');
            }

            this.saveBooks();
            this.closeModal('book-modal');
            this.renderAdminBooks(document.getElementById('admin-search-book').value, document.getElementById('admin-category-filter').value);
            this.setBtnLoading('save-book-btn', false);
        }, 500);
    },

    deleteBook(id) {
        const book = this.state.books.find(b => b.id === id);
        if (!book) return;

        if (!book.isAvailable) {
            this.showToast('Action Denied', 'error', 'You cannot delete a book while it is borrowed.');
            return;
        }

        if (confirm(`Are you sure you want to permanently delete "${book.title}"?`)) {
            this.state.books = this.state.books.filter(b => b.id !== id);
            this.saveBooks();
            this.renderAdminBooks(document.getElementById('admin-search-book').value, document.getElementById('admin-category-filter').value);
            this.showToast('Book Deleted', 'success', `"${book.title}" was removed.`);
        }
    },

    // --- User Dashboard ---
    switchUserView(view, btn = null) {
        if (!btn) btn = document.querySelector(`.nav-btn[onclick*="${view}"]`);
        if (btn) {
            document.querySelectorAll('#user-dashboard-page .nav-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        }

        document.querySelectorAll('#user-dashboard-page .view-content').forEach(v => v.classList.add('hidden'));
        const targetView = document.getElementById(`user-view-${view}`);
        if (targetView) {
            targetView.classList.remove('hidden');
            void targetView.offsetWidth; // reflow
        }

        document.getElementById('user-topbar-title').textContent = view === 'browse' ? 'Browse Catalog' : 'My Virtual Shelf';
        document.getElementById('user-avatar-initials').textContent = this.state.currentUser.substring(0, 2);
        document.getElementById('user-full-username').textContent = this.state.currentUser;

        if (view === 'browse') this.renderUserBrowse(document.getElementById('user-search-book')?.value || '', document.getElementById('user-category-filter')?.value || '');
        else if (view === 'shelf') this.renderUserShelf();

        this.checkDeadlines();
    },

    clickUserNav(view) { this.switchUserView(view); },

    renderUserBrowse(query = '', categoryFilter = '') {
        const grid = document.getElementById('user-available-books');
        const emptyState = document.getElementById('user-browse-empty');
        grid.innerHTML = '';

        const books = this.state.books.filter(b => {
            const matchQuery = !query || b.title.toLowerCase().includes(query.toLowerCase()) || b.author.toLowerCase().includes(query.toLowerCase()) || (b.category && b.category.toLowerCase().includes(query.toLowerCase()));
            const matchCat = !categoryFilter || b.category === categoryFilter;
            return matchQuery && matchCat;
        });

        if (books.length === 0) {
            emptyState.classList.remove('hidden');
            return;
        }
        emptyState.classList.add('hidden');

        // Render Cards
        books.forEach(b => {
            const colors = ['#8b5cf6', '#3b82f6', '#10b981', '#f59e0b', '#ec4899'];
            const randomColor = colors[b.id.charCodeAt(0) % colors.length];
            const card = document.createElement('div');
            card.className = 'book-card border border-white/10';

            // Disable borrow button if unavailable
            const btnHtml = b.isAvailable
                ? `<button class="btn btn-primary px-4 py-2 rounded-lg text-sm font-bold shadow-btn hover-lift text-pure-white" onclick="app.openBorrowModal('${b.id}')">Borrow</button>`
                : `<button class="btn btn-glass px-4 py-2 rounded-lg text-sm font-bold opacity-60 cursor-not-allowed" disabled>Unavailable</button>`;

            const statusHtml = b.isAvailable
                ? `<span class="book-status-badge bg-success/10 text-success border border-success/20">Available</span>`
                : `<span class="book-status-badge bg-warning/10 text-warning border border-warning/20">Issued</span>`;

            card.innerHTML = `
                <div class="book-cover-placeholder relative" style="background: linear-gradient(135deg, ${randomColor}20, ${randomColor}10);">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" class="opacity-60" stroke="${randomColor}" stroke-width="1.5"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
                </div>
                <div class="book-info">
                    <h4 class="font-bold text-white mb-1 truncate">${b.title}</h4>
                    <div class="flex align-center gap-2 mb-4">
                        <p class="text-xs text-muted truncate m-0">${b.author}</p>
                        ${b.category ? `<span class="category-badge">${b.category}</span>` : ''}
                    </div>
                    <div class="mt-auto pt-4 border-t border-white/10 flex justify-between align-center">
                        ${statusHtml}
                        ${btnHtml}
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    },

    searchUserBooks() { this.renderUserBrowse(document.getElementById('user-search-book').value, document.getElementById('user-category-filter').value); },

    renderUserShelf() {
        const grid = document.getElementById('user-my-books');
        const emptyState = document.getElementById('user-shelf-empty');
        grid.innerHTML = '';

        const myBooks = this.state.books.filter(b => b.borrower === this.state.currentUser);

        document.getElementById('borrowed-count').textContent = myBooks.length;
        document.getElementById('borrow-progress').style.width = `${(myBooks.length / 3) * 100}%`;

        if (myBooks.length === 0) {
            emptyState.classList.remove('hidden');
            return;
        }
        emptyState.classList.add('hidden');

        myBooks.forEach(b => {
            const dueDate = new Date(b.dueDate);
            const now = new Date();
            const isOverdue = dueDate < now;
            const diffTime = Math.abs(dueDate - now);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            const dueSoon = !isOverdue && diffDays <= 2;

            const card = document.createElement('div');
            card.className = `book-card ${isOverdue ? 'border-danger/50 shadow-md shadow-danger/20' : (dueSoon ? 'border-warning/50' : 'border-white/10')}`;

            let statusHtml = `<span class="text-xs font-semibold text-muted flex align-center gap-1"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg> Due ${dueDate.toLocaleDateString()}</span>`;
            if (isOverdue) {
                statusHtml = `<span class="text-xs font-bold text-danger flex align-center gap-1"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" x2="12" y1="9" y2="13"/><line x1="12" x2="12.01" y1="17" y2="17"/></svg> Overdue</span>`;
            } else if (dueSoon) {
                statusHtml = `<span class="text-xs font-bold text-warning flex align-center gap-1"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg> Due Soon</span>`;
            }

            card.innerHTML = `
                 <div class="px-5 py-6 flex-1 flex flex-col relative overflow-hidden bg-white/5">
                     <div class="absolute -right-4 -top-4 text-white/5 pointer-events-none"><svg width="100" height="100" viewBox="0 0 24 24" fill="currentColor"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg></div>
                     <div class="w-12 h-12 bg-primary/20 rounded-xl flex-center text-primary mb-4 relative z-10"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m16 6-4-4-4 4"/><path d="M12 2v14"/><path d="M20 18H4v-7"/></svg></div>
                     
                     <h4 class="font-bold text-white mb-1 truncate relative z-10">${b.title}</h4>
                     
                     <div class="flex align-center gap-2 mb-4 relative z-10">
                        <p class="text-xs text-muted m-0 truncate">${b.author}</p>
                        ${b.category ? `<span class="category-badge">${b.category}</span>` : ''}
                     </div>
                     
                     <div class="mt-auto pt-4 border-t border-white/10 flex justify-between align-center relative z-10">
                         ${statusHtml}
                         <button class="btn btn-outline-gray px-3 py-1.5 rounded-lg text-xs font-bold transition-all" onclick="app.returnBook('${b.id}')">Return Book</button>
                     </div>
                 </div>
             `;
            grid.appendChild(card);
        });
    },

    checkDeadlines() {
        const myBooks = this.state.books.filter(b => b.borrower === this.state.currentUser);
        const alertBox = document.getElementById('due-deadline-alert');
        let needsAlert = false;

        const now = new Date();
        myBooks.forEach(b => {
            const diffDays = Math.ceil((new Date(b.dueDate) - now) / (1000 * 60 * 60 * 24));
            if (new Date(b.dueDate) < now || diffDays <= 2) needsAlert = true;
        });

        if (needsAlert && alertBox) alertBox.classList.remove('hidden');
        else if (alertBox) alertBox.classList.add('hidden');
    },

    // --- Modal Logic ---
    openModal(modalId) {
        document.getElementById('modal-backdrop').classList.remove('hidden');
        document.getElementById(modalId).classList.remove('hidden');

        // CSS transitions trick
        setTimeout(() => document.getElementById('modal-backdrop').classList.add('opacity-100'), 10);
    },

    closeModal(modalId) {
        document.getElementById('modal-backdrop').classList.remove('opacity-100');
        setTimeout(() => {
            document.getElementById('modal-backdrop').classList.add('hidden');
            document.getElementById(modalId).classList.add('hidden');
        }, 300);
    },

    closeAllModals() {
        ['book-modal', 'borrow-modal'].forEach(id => {
            if (!document.getElementById(id).classList.contains('hidden')) this.closeModal(id);
        });
    },

    // --- Borrow/Return Workflow ---
    openBorrowModal(id) {
        const myBooks = this.state.books.filter(b => b.borrower === this.state.currentUser);
        if (myBooks.length >= 3) {
            this.showToast('Limit Reached', 'error', 'You have reached the maximum borrowing limit of 3 books.');
            return;
        }

        const book = this.state.books.find(b => b.id === id);
        if (!book || !book.isAvailable) return;

        document.getElementById('borrow-form').reset();
        document.getElementById('borrow-book-id').value = book.id;
        document.getElementById('borrow-book-title-display').textContent = book.title;
        document.getElementById('borrow-book-author-display').textContent = book.author;

        this.openModal('borrow-modal');
    },

    confirmBorrow(e) {
        e.preventDefault();
        this.setBtnLoading('confirm-borrow-btn', true);

        const id = document.getElementById('borrow-book-id').value;
        const dueDate = document.getElementById('borrow-deadline').value;

        setTimeout(() => {
            const book = this.state.books.find(b => b.id === id);

            // Double check safety
            if (book && book.isAvailable) {
                book.isAvailable = false;
                book.borrower = this.state.currentUser;
                book.borrowDate = new Date().toISOString();
                book.dueDate = new Date(dueDate).toISOString();

                this.saveBooks();
                this.closeModal('borrow-modal');
                this.showToast('Success!', 'success', `You have borrowed "${book.title}".`);
                this.renderUserBrowse(document.getElementById('user-search-book').value, document.getElementById('user-category-filter').value);
                this.checkDeadlines();
            } else {
                this.showToast('Error', 'error', 'This book is no longer available.');
                this.closeModal('borrow-modal');
            }
            this.setBtnLoading('confirm-borrow-btn', false);
        }, 600);
    },

    returnBook(id) {
        if (confirm('Are you turning this book back into the library?')) {
            const book = this.state.books.find(b => b.id === id);
            if (book && book.borrower === this.state.currentUser) {
                book.isAvailable = true;
                book.borrower = null; book.borrowDate = null; book.dueDate = null;

                this.saveBooks();
                this.showToast('Returned', 'info', `"${book.title}" was returned. Thank you!`);
                this.renderUserShelf();
                this.checkDeadlines();
            }
        }
    }
};

// Start application
document.addEventListener('DOMContentLoaded', () => app.init());