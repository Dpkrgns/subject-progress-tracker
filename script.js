document.addEventListener('DOMContentLoaded', function () {
    const loadSubjectsBtn = document.getElementById('loadSubjectsBtn');
    const resetProgressBtn = document.getElementById('resetProgressBtn');
    const semesterSelect = document.getElementById('semesterSelect');
    const subjectsContainer = document.getElementById('subjectsContainer');
    const totalProgressFill = document.getElementById('totalProgressFill');
    const totalProgressText = document.getElementById('totalProgressText');

    const semesterData = {
        1: [
            {
                title: 'Problem Solving and Computer Programming',
                topics: [
                    'Introduction to Computers and Algorithms',
                    'C Programming Basics: Data Types, Operators, Flow Control',
                    'Functions and Recursion',
                    'Arrays, Pointers, and Strings',
                    'Structures, File Handling, Macros'
                ]
            },
            {
                title: 'Introduction to Computer Systems',
                topics: [
                    'Digital and Analog Computers',
                    'Memory Hierarchy and Cache',
                    'Operating Systems and System Software',
                    'Number Systems and Boolean Logic',
                    'Networks and Communication Protocols'
                ]
            },
            {
                title: 'Engineering Visualisation',
                topics: [
                    'Orthographic and Isometric Projections',
                    'Sectional Views and Dimensioning',
                    'CAD Tools Basics',
                    'Assembly Drawings',
                    'Freehand Sketching'
                ]
            },
            {
                title: 'Advanced Calculus (Calculus III)',
                topics: [
                    'Partial Derivatives and Gradient',
                    'Multiple Integrals',
                    'Vector Calculus: Divergence and Curl',
                    'Green\'s, Stokes\'s, and Divergence Theorems',
                    'Line and Surface Integrals'
                ]
            },
            {
                title: 'Human Values and Ethics',
                topics: [
                    'Self and Personality Development',
                    'Ethical Theories and Morality',
                    'Workplace Ethics and Human Rights',
                    'Leadership and Empathy',
                    'Value-based Living'
                ]
            }
        ],
        2: [
            {
                title: 'Data Structures',
                topics: [
                    'Arrays and Linked Lists',
                    'Stacks and Queues',
                    'Trees and Graphs',
                    'Searching and Sorting',
                    'Algorithm Design Techniques'
                ]
            },
            {
                title: 'Discrete Mathematics',
                topics: [
                    'Propositional Logic and Predicate Calculus',
                    'Set Theory and Relations',
                    'Graph Theory and Trees',
                    'Functions and Recursion',
                    'Algebraic Structures and Combinatorics'
                ]
            },
            {
                title: 'System Programming',
                topics: [
                    'Assemblers and Macros',
                    'Linkers and Loaders',
                    'Compiler Phases and Debuggers',
                    'Operating System Basics'
                ]
            },

            {
                title: 'Applied Linear Algebra',
                topics: [
                    'Matrices',
                    'Vector Spaces',
                    'Linear Transformations',
                    'Eigenvalues',
                    'Orthogonal Projections'
                ]
            },




            {
                title: 'Introduction to Hardware',
                topics: [
                    'Computer Components and Assembly',
                    'Electronics Components and Testing',
                    'Circuit Simulation',
                    'Input/Output Devices'
                ]
            }
        ]
    };

    // Call this after rendering subjects or when a checkbox changes
    function updateTotalProgress() {
        const allCheckboxes = subjectsContainer.querySelectorAll('input[type="checkbox"]');
        const checked = subjectsContainer.querySelectorAll('input[type="checkbox"]:checked').length;
        const percent = allCheckboxes.length ? (checked / allCheckboxes.length) * 100 : 0;
        totalProgressFill.style.width = percent + '%';
        if (totalProgressText) {
            totalProgressText.textContent = Math.round(percent) + '%';
        }
    }

    // Attach this to each checkbox after rendering subjects
    function attachCheckboxListeners() {
        const allCheckboxes = subjectsContainer.querySelectorAll('input[type="checkbox"]');
        allCheckboxes.forEach(cb => {
            cb.addEventListener('change', updateTotalProgress);
        });
    }

    loadSubjectsBtn.addEventListener('click', function () {
        const selectedSemester = semesterSelect.value;
        const subjects = semesterData[selectedSemester];
        subjectsContainer.innerHTML = '';

        if (!subjects || subjects.length === 0) {
            subjectsContainer.innerHTML = '<p>No subjects available for the selected semester.</p>';
            return;
        }

        // Store all subject progress update functions
        const subjectProgressUpdaters = [];

        subjects.forEach(subject => {
            const subjectEl = document.createElement('div');
            subjectEl.className = 'subject';

            // Subject name
            const titleEl = document.createElement('h2');
            titleEl.textContent = subject.title;
            subjectEl.appendChild(titleEl);

            // Add Notes button and notes box
            const notesKey = `notes_${selectedSemester}_${subject.title}`;
            const notesContainer = document.createElement('div');
            notesContainer.className = 'notes-container';
            const addNotesBtn = document.createElement('button');
            addNotesBtn.textContent = '📝 Add Notes';
            addNotesBtn.className = 'add-notes-btn';
            notesContainer.appendChild(addNotesBtn);

            const notesBox = document.createElement('div');
            notesBox.className = 'notes-box';
            notesBox.style.display = 'none';
            notesBox.innerHTML = `
                <textarea rows="4" placeholder="Type your notes, formulas, or tips here..."></textarea>
                <div style="margin-top: 0.5rem;">
                    <button class="save-notes-btn">Save</button>
                    <button class="close-notes-btn" style="margin-left: 0.5rem;">Close</button>
                </div>
            `;
            notesContainer.appendChild(notesBox);
            subjectEl.appendChild(notesContainer);

            // Load saved notes if any
            const textarea = notesBox.querySelector('textarea');
            const savedNotes = localStorage.getItem(notesKey);
            if (savedNotes) textarea.value = savedNotes;

            addNotesBtn.onclick = () => {
                notesBox.style.display = 'block';
                textarea.focus();
            };
            notesBox.querySelector('.close-notes-btn').onclick = () => {
                notesBox.style.display = 'none';
            };
            notesBox.querySelector('.save-notes-btn').onclick = () => {
                localStorage.setItem(notesKey, textarea.value);
                notesBox.style.display = 'none';
            };

            // Progress bar below subject name
            const progressContainer = document.createElement('div');
            progressContainer.className = 'progress-container';
            const progressBar = document.createElement('div');
            progressBar.className = 'progress-bar';
            const progressFill = document.createElement('div');
            progressFill.className = 'progress-fill';
            progressBar.appendChild(progressFill);
            progressContainer.appendChild(progressBar);

            // Progress text
            const progressText = document.createElement('div');
            progressText.className = 'progress-text';
            progressContainer.appendChild(progressText);

            subjectEl.appendChild(progressContainer);

            // Topics list
            const unitEl = document.createElement('div');
            unitEl.className = 'unit';
            unitEl.innerHTML = '<h3>Topics:</h3>';
            const ul = document.createElement('ul');

            subject.topics.forEach(topic => {
                const li = document.createElement('li');
                // Bookmark key for this topic
                const bookmarkKey = `bookmark_${selectedSemester}_${subject.title}_${topic}`;
                const isBookmarked = localStorage.getItem(bookmarkKey) === '1';
                // Star button
                const starBtn = document.createElement('button');
                starBtn.className = 'star-btn';
                starBtn.title = 'Bookmark for revision';
                starBtn.innerHTML = isBookmarked
                    ? '<svg class="star" width="20" height="20" viewBox="0 0 20 20" fill="#FFD600" stroke="#FFD600" stroke-width="1.5"><polygon points="10,2 12.59,7.36 18.51,8.09 14,12.26 15.18,18.09 10,15.1 4.82,18.09 6,12.26 1.49,8.09 7.41,7.36"/></svg>'
                    : '<svg class="star" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#FFD600" stroke-width="1.5"><polygon points="10,2 12.59,7.36 18.51,8.09 14,12.26 15.18,18.09 10,15.1 4.82,18.09 6,12.26 1.49,8.09 7.41,7.36"/></svg>';
                starBtn.onclick = function(e) {
                    e.stopPropagation();
                    const currentlyBookmarked = localStorage.getItem(bookmarkKey) === '1';
                    if (currentlyBookmarked) {
                        localStorage.setItem(bookmarkKey, '0');
                        starBtn.innerHTML = '<svg class="star" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#FFD600" stroke-width="1.5"><polygon points="10,2 12.59,7.36 18.51,8.09 14,12.26 15.18,18.09 10,15.1 4.82,18.09 6,12.26 1.49,8.09 7.41,7.36"/></svg>';
                    } else {
                        localStorage.setItem(bookmarkKey, '1');
                        starBtn.innerHTML = '<svg class="star" width="20" height="20" viewBox="0 0 20 20" fill="#FFD600" stroke="#FFD600" stroke-width="1.5"><polygon points="10,2 12.59,7.36 18.51,8.09 14,12.26 15.18,18.09 10,15.1 4.82,18.09 6,12.26 1.49,8.09 7.41,7.36"/></svg>';
                    }
                };
                li.innerHTML = `<label><input type="checkbox"> ${topic}</label>`;
                li.prepend(starBtn);
                ul.appendChild(li);
                // Save progress in localStorage
                const progressKey = `progress_${selectedSemester}_${subject.title}_${topic}`;
                const savedProgress = localStorage.getItem(progressKey);
                if (savedProgress === '1') {
                    li.querySelector('input[type="checkbox"]').checked = true;
                }
                li.querySelector('input[type="checkbox"]').addEventListener('change', function() {
                    localStorage.setItem(progressKey, this.checked ? '1' : '0');
                    updateSubjectProgress();
                    updateTotalProgress();
                });
            });

            unitEl.appendChild(ul);
            subjectEl.appendChild(unitEl);

            // Add PYQs section
            const pyqSection = document.createElement('div');
            pyqSection.className = 'pyq-section';
            pyqSection.innerHTML = `
                <h3>PYQs (Previous Year Questions):</h3>
                <ul class="pyq-list">
                    <li><a href="#" target="_blank">PYQ 2021</a></li>
                    <li><a href="#" target="_blank">PYQ 2022</a></li>
                    <li><a href="#" target="_blank">PYQ 2023</a></li>
                </ul>
            `;
            subjectEl.appendChild(pyqSection);

            // Add Resources section
            const resourcesSection = document.createElement('div');
            resourcesSection.className = 'resources-section';
            resourcesSection.innerHTML = `
                <h3>Resources:</h3>
                <ul class="resources-list">
                    <li><a href="#" target="_blank">Resource 1</a></li>
                    <li><a href="#" target="_blank">Resource 2</a></li>
                    <li><a href="#" target="_blank">Resource 3</a></li>
                </ul>
            `;
            subjectEl.appendChild(resourcesSection);

            subjectsContainer.appendChild(subjectEl);

            // Subject progress update logic
            const checkboxes = ul.querySelectorAll('input[type="checkbox"]');
            function updateSubjectProgress() {
                const checkedCount = [...checkboxes].filter(c => c.checked).length;
                const percent = Math.round((checkedCount / checkboxes.length) * 100);
                progressFill.style.width = `${percent}%`;
                progressText.textContent = `${percent}% Complete`;
            }
            // Store updater for later use (e.g., reset)
            subjectProgressUpdaters.push(updateSubjectProgress);

            checkboxes.forEach(cb => {
                cb.addEventListener('change', () => {
                    updateSubjectProgress();
                    updateTotalProgress();
                });
            });
            updateSubjectProgress();
        });

        // Save updaters for reset
        subjectsContainer._subjectProgressUpdaters = subjectProgressUpdaters;

        // No need to call attachCheckboxListeners() here!
        updateTotalProgress();
    });

    resetProgressBtn.addEventListener('click', function() {
        if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
            // Clear all progress-related localStorage items
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key.startsWith('progress_') || key.startsWith('notes_') || key.startsWith('bookmark_')) {
                    localStorage.removeItem(key);
                }
            }
            // Reload the current semester to reflect changes
            loadSubjectsBtn.click();
        }
    });

    // Initial call if subjects are rendered on page load
    attachCheckboxListeners();
    updateTotalProgress();

    // Dark Mode Toggle
    const darkModeToggle = document.getElementById('darkModeToggle');

    if (darkModeToggle) {
        if (localStorage.getItem('theme') === 'dark') {
            document.body.classList.add('dark-mode');
            darkModeToggle.textContent = '☀️ Light Mode';
        }

        darkModeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            darkModeToggle.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
    }

    // Motivational Quotes
    const quotes = [
        "🔥 Believe in yourself and all that you are! 🔥",
        "🔥 Every day is a new beginning. 🔥",
        "🔥 Success is the sum of small efforts, repeated. 🔥",
        "🔥 Stay positive, work hard, make it happen! 🔥",
        "🔥 You are capable of amazing things. 🔥",
        "🔥 Dream big, work hard, stay focused. 🔥",
        "🔥 Progress, not perfection. 🔥",
        "🔥 The secret to getting ahead is getting started. 🔥",
        "🔥 Don't watch the clock; do what it does. Keep going. 🔥",
        "🔥 Great things never come from comfort zones. 🔥"
    ];
    const quoteEl = document.getElementById('motivationQuote');
    if (quoteEl) {
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
        quoteEl.textContent = randomQuote;
    }

    // --- Deadline Modal Logic ---
    const setDeadlineBtn = document.getElementById('setDeadlineBtn');
    const deadlineModal = document.getElementById('deadlineModal');
    const closeDeadlineModal = document.getElementById('closeDeadlineModal');
    const deadlineForm = document.getElementById('deadlineForm');
    const deadlineDateInput = document.getElementById('deadlineDate');
    const deadlineTitleInput = document.getElementById('deadlineTitle');

    // Store deadlines as { 'YYYY-MM-DD': 'title' }
    function getDeadlines() {
        return JSON.parse(localStorage.getItem('deadlines') || '{}');
    }
    function setDeadlines(obj) {
        localStorage.setItem('deadlines', JSON.stringify(obj));
    }

    setDeadlineBtn.onclick = () => {
        deadlineModal.style.display = 'flex';
        deadlineDateInput.value = '';
        deadlineTitleInput.value = '';
    };
    closeDeadlineModal.onclick = () => {
        deadlineModal.style.display = 'none';
    };
    deadlineForm.onsubmit = function(e) {
        e.preventDefault();
        const date = deadlineDateInput.value;
        const title = deadlineTitleInput.value.trim();
        if (!date || !title) return;
        const deadlines = getDeadlines();
        deadlines[date] = title;
        setDeadlines(deadlines);
        deadlineModal.style.display = 'none';
        if (calendarContainer) renderCalendar(calendarContainer); // re-render calendar
    };
    // Close modal on outside click
    window.onclick = function(event) {
        if (event.target === deadlineModal) deadlineModal.style.display = 'none';
    };

    // --- Update calendar to show deadlines ---
    function renderCalendar(container) {
        const now = new Date();
        let month = now.getMonth();
        let year = now.getFullYear();
        const deadlines = getDeadlines();
        function draw() {
            container.innerHTML = '';
            const cal = document.createElement('div');
            cal.className = 'calendar-widget';
            // Header
            const header = document.createElement('div');
            header.className = 'calendar-header';
            const prev = document.createElement('button');
            prev.textContent = '<';
            prev.className = 'calendar-nav';
            prev.onclick = () => { month--; if (month < 0) { month = 11; year--; } draw(); };
            const next = document.createElement('button');
            next.textContent = '>';
            next.className = 'calendar-nav';
            next.onclick = () => { month++; if (month > 11) { month = 0; year++; } draw(); };
            const title = document.createElement('span');
            title.className = 'calendar-title';
            title.textContent = `${new Date(year, month).toLocaleString('default', { month: 'long' })} ${year}`;
            header.appendChild(prev);
            header.appendChild(title);
            header.appendChild(next);
            cal.appendChild(header);
            // Days of week
            const daysRow = document.createElement('div');
            daysRow.className = 'calendar-days-row';
            ['S','M','T','W','T','F','S'].forEach(d => {
                const day = document.createElement('span');
                day.className = 'calendar-day-label';
                day.textContent = d;
                daysRow.appendChild(day);
            });
            cal.appendChild(daysRow);
            // Dates
            const dates = document.createElement('div');
            dates.className = 'calendar-dates';
            const firstDay = new Date(year, month, 1).getDay();
            const daysInMonth = new Date(year, month+1, 0).getDate();
            for (let i = 0; i < firstDay; i++) {
                const empty = document.createElement('span');
                empty.className = 'calendar-date empty';
                dates.appendChild(empty);
            }
            for (let d = 1; d <= daysInMonth; d++) {
                const date = document.createElement('span');
                date.className = 'calendar-date';
                const dateStr = `${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
                if (d === now.getDate() && month === now.getMonth() && year === now.getFullYear()) {
                    date.classList.add('today');
                }
                if (deadlines[dateStr]) {
                    date.classList.add('deadline');
                    date.title = deadlines[dateStr];
                    date.onclick = function(e) {
                        e.stopPropagation();
                        alert(`Deadline: ${deadlines[dateStr]}`);
                    };
                }
                date.textContent = d;
                dates.appendChild(date);
            }
            cal.appendChild(dates);
            container.appendChild(cal);
        }
        draw();
    }
    const calendarContainer = document.getElementById('calendarContainer');
    if (calendarContainer) renderCalendar(calendarContainer);
});
