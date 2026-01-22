// Default meal plan - customize this!
const defaultMealPlan = {
    Monday: {
        breakfast: { time: '7:30 AM', items: ['1/2 Φλ. Δημητριακά ολικής'] },
        snack1: { time: '10:30 AM', items: ['2 φέτες ψωμί + 1 τυρί'] },
        lunch: { time: '1:00 PM', items: ['2 κομμάτια κοτόπουλο + 1/2 Φλ. ρύζι'] },
        snack2: { time: '5:00 PM', items: ['1 φρούτο + 10 αμύγδαλα'] },
        dinner: { time: '8:00 PM', items: ['Σαλάτα τόνο/κοτόπουλο/αυγά'] }
    },
    Tuesday: {
        breakfast: { time: '7:30 AM', items: ['3-4 Κ.Σ. βρώμι + μέλι + γάλα'] },
        snack1: { time: '10:30 AM', items: ['Cottage Cheese + γαλοπούλα + μέλι'] },
        lunch: { time: '1:00 PM', items: ['Όσπρια (φασόλια/λουβί/φακές)'] },
        snack2: { time: '5:00 PM', items: ['1 φρούτο + 10 αμύγδαλα'] },
        dinner: { time: '8:00 PM', items: ['Μακαρόνια + σάλτσα ντομάτας'] }
    },
    Wednesday: {
        breakfast: { time: '7:30 AM', items: ['1/2 Φλ. Δημητριακά ολικής'] },
        snack1: { time: '10:30 AM', items: ['2 φέτες ψωμί + 1 τυρί'] },
        lunch: { time: '1:00 PM', items: ['2 κομμάτια κοτόπουλο + 1 μέτρια γλυκοπατάτα'] },
        snack2: { time: '5:00 PM', items: ['1 φρούτο + 10 αμύγδαλα'] },
        dinner: { time: '8:00 PM', items: ['Σαλάτα τόνο/κοτόπουλο/αυγά'] }
    },
    Thursday: {
        breakfast: { time: '7:30 AM', items: ['3-4 Κ.Σ. βρώμι + μέλι + γάλα'] },
        snack1: { time: '10:30 AM', items: ['Cottage Cheese + γαλοπούλα + μέλι'] },
        lunch: { time: '1:00 PM', items: ['Όσπρια (φασόλια/λουβί/φακές)'] },
        snack2: { time: '5:00 PM', items: ['1 φρούτο + 10 αμύγδαλα'] },
        dinner: { time: '8:00 PM', items: ['Ρύζι με 2/3 Φλ. θαλασσινά'] }
    },
    Friday: {
        breakfast: { time: '7:30 AM', items: ['1/2 Φλ. Δημητριακά ολικής'] },
        snack1: { time: '10:30 AM', items: ['2 φέτες ψωμί + 1 τυρί'] },
        lunch: { time: '1:00 PM', items: ['1 φιλέτο ψάρι/σολομός + ρύζι'] },
        snack2: { time: '5:00 PM', items: ['1 φρούτο + 10 αμύγδαλα'] },
        dinner: { time: '8:00 PM', items: ['1 πίτα σουβλάκια'] }
    },
    Saturday: {
        breakfast: { time: '9:00 AM', items: ['Ομελέτα + 1 φέτα ψωμί'] },
        lunch: { time: '2:00 PM', items: ['Μπριζόλα + λαχανικά/ρύζι/γλυκοπατάτα'] },
        snack1: { time: '5:00 PM', items: ['1 φρούτο + 10 αμύγδαλα'] },
        dinner: { time: '7:30 PM', items: ['Σαλάτα τόνο/κοτόπουλο/αυγά'] }
    },
    Sunday: {
        breakfast: { time: '9:00 AM', items: ['Αυγό βραστό + ψωμί + γαλοπούλα + ντομάτα/αγγουράκι'] },
        lunch: { time: '2:00 PM', items: ['1 φιλέτο ψάρι/σολομός + ρύζι/γλυκοπατάτα/λαχανικά'] },
        snack1: { time: '5:00 PM', items: ['1 φρούτο + 10 αμύγδαλα'] },
        dinner: { time: '7:30 PM', items: ['Σαλάτα τόνο/κοτόπουλο/αυγά'] }
    }
};

const mealIcons = {
    breakfast: '🌅',
    snack1: '🍎',
    lunch: '☀️',
    snack2: '🥜',
    dinner: '🌙'
};

const mealNames = {
    breakfast: 'Breakfast',
    snack1: 'Morning Snack',
    lunch: 'Lunch',
    snack2: 'Afternoon Snack',
    dinner: 'Dinner'
};

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

// State
let currentDayIndex = new Date().getDay();
let mealPlan = loadMealPlan();
let completedItems = loadCompletedItems();

// DOM Elements
const currentDateEl = document.getElementById('currentDate');
const dayNameEl = document.getElementById('dayName');
const mealListEl = document.getElementById('mealList');
const progressFillEl = document.getElementById('progressFill');
const progressTextEl = document.getElementById('progressText');
const prevDayBtn = document.getElementById('prevDay');
const nextDayBtn = document.getElementById('nextDay');
const resetDayBtn = document.getElementById('resetDay');
const weekViewModal = document.getElementById('weekView');
const editViewModal = document.getElementById('editView');
const weekStatsEl = document.getElementById('weekStats');
const editFormsEl = document.getElementById('editForms');
const savePlanBtn = document.getElementById('savePlan');
const navItems = document.querySelectorAll('.nav-item');
const closeButtons = document.querySelectorAll('[data-close]');

// Initialize
function init() {
    updateDate();
    renderMeals();
    setupEventListeners();
    registerServiceWorker();
}

function updateDate() {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    currentDateEl.textContent = today.toLocaleDateString('en-US', options);
}

function loadMealPlan() {
    const saved = localStorage.getItem('mealPlan');
    return saved ? JSON.parse(saved) : defaultMealPlan;
}

function saveMealPlan() {
    localStorage.setItem('mealPlan', JSON.stringify(mealPlan));
}

function loadCompletedItems() {
    const saved = localStorage.getItem('completedItems');
    return saved ? JSON.parse(saved) : {};
}

function saveCompletedItems() {
    localStorage.setItem('completedItems', JSON.stringify(completedItems));
}

function getDateKey(dayIndex) {
    const today = new Date();
    const diff = dayIndex - today.getDay();
    const date = new Date(today);
    date.setDate(today.getDate() + diff);
    return date.toISOString().split('T')[0];
}

function renderMeals() {
    const dayName = days[currentDayIndex];
    dayNameEl.textContent = dayName;

    const dayMeals = mealPlan[dayName];
    const dateKey = getDateKey(currentDayIndex);

    if (!completedItems[dateKey]) {
        completedItems[dateKey] = {};
    }

    let html = '';
    let totalItems = 0;
    let completedCount = 0;

    for (const [mealType, meal] of Object.entries(dayMeals)) {
        const mealCompleted = meal.items.every((_, idx) =>
            completedItems[dateKey][`${mealType}-${idx}`]
        );

        html += `
            <div class="meal-card ${mealCompleted ? 'completed' : ''}">
                <div class="meal-header">
                    <span class="meal-icon">${mealIcons[mealType]}</span>
                    <span class="meal-type">${mealNames[mealType]}</span>
                    <span class="meal-time">${meal.time}</span>
                </div>
                <div class="meal-items">
        `;

        meal.items.forEach((item, idx) => {
            const itemId = `${mealType}-${idx}`;
            const isChecked = completedItems[dateKey][itemId];
            totalItems++;
            if (isChecked) completedCount++;

            html += `
                <div class="meal-item ${isChecked ? 'checked' : ''}">
                    <input type="checkbox" id="${itemId}" ${isChecked ? 'checked' : ''}
                           data-meal="${mealType}" data-index="${idx}">
                    <label for="${itemId}">${item}</label>
                </div>
            `;
        });

        html += `
                </div>
            </div>
        `;
    }

    mealListEl.innerHTML = html;
    updateProgress(completedCount, totalItems);

    // Add checkbox listeners
    mealListEl.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
        checkbox.addEventListener('change', handleCheckboxChange);
    });
}

function handleCheckboxChange(e) {
    const { meal, index } = e.target.dataset;
    const dateKey = getDateKey(currentDayIndex);
    const itemId = `${meal}-${index}`;

    if (!completedItems[dateKey]) {
        completedItems[dateKey] = {};
    }

    completedItems[dateKey][itemId] = e.target.checked;
    saveCompletedItems();
    renderMeals();
}

function updateProgress(completed, total) {
    const percentage = total > 0 ? (completed / total) * 100 : 0;
    progressFillEl.style.width = `${percentage}%`;
    progressTextEl.textContent = `${completed}/${total} completed`;
}

function changeDay(direction) {
    currentDayIndex = (currentDayIndex + direction + 7) % 7;
    renderMeals();
}

function resetDay() {
    const dateKey = getDateKey(currentDayIndex);
    completedItems[dateKey] = {};
    saveCompletedItems();
    renderMeals();
}

function showWeekView() {
    let html = '';
    const today = new Date().getDay();

    days.forEach((day, idx) => {
        const dateKey = getDateKey(idx);
        const dayMeals = mealPlan[day];
        let total = 0;
        let completed = 0;

        for (const meal of Object.values(dayMeals)) {
            total += meal.items.length;
            meal.items.forEach((_, i) => {
                const mealType = Object.keys(dayMeals).find(k => dayMeals[k] === meal);
                if (completedItems[dateKey]?.[`${mealType}-${i}`]) {
                    completed++;
                }
            });
        }

        const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
        const isToday = idx === today;

        html += `
            <div class="day-stat ${isToday ? 'today' : ''}">
                <span class="day-stat-name">${day}${isToday ? ' (Today)' : ''}</span>
                <span class="day-stat-progress">${percentage}%</span>
            </div>
        `;
    });

    weekStatsEl.innerHTML = html;
    weekViewModal.classList.remove('hidden');
}

function showEditView() {
    const dayName = days[currentDayIndex];
    const dayMeals = mealPlan[dayName];

    let html = `<h3 style="margin-bottom: 16px;">${dayName}</h3>`;

    for (const [mealType, meal] of Object.entries(dayMeals)) {
        html += `
            <div class="edit-section">
                <label>${mealIcons[mealType]} ${mealNames[mealType]} (${meal.time})</label>
                <textarea data-meal="${mealType}">${meal.items.join('\n')}</textarea>
            </div>
        `;
    }

    editFormsEl.innerHTML = html;
    editViewModal.classList.remove('hidden');
}

function savePlanChanges() {
    const dayName = days[currentDayIndex];
    const textareas = editFormsEl.querySelectorAll('textarea');

    textareas.forEach(textarea => {
        const mealType = textarea.dataset.meal;
        const items = textarea.value.split('\n').filter(item => item.trim());
        mealPlan[dayName][mealType].items = items;
    });

    saveMealPlan();
    editViewModal.classList.add('hidden');
    renderMeals();
}

function setupEventListeners() {
    prevDayBtn.addEventListener('click', () => changeDay(-1));
    nextDayBtn.addEventListener('click', () => changeDay(1));
    resetDayBtn.addEventListener('click', resetDay);
    savePlanBtn.addEventListener('click', savePlanChanges);

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const view = item.dataset.view;
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');

            if (view === 'week') {
                showWeekView();
            } else if (view === 'edit') {
                showEditView();
            }
        });
    });

    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.dataset.close;
            document.getElementById(modalId).classList.add('hidden');
            navItems.forEach(n => n.classList.remove('active'));
            document.querySelector('[data-view="today"]').classList.add('active');
        });
    });

    // Close modals on backdrop click
    [weekViewModal, editViewModal].forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.add('hidden');
                navItems.forEach(n => n.classList.remove('active'));
                document.querySelector('[data-view="today"]').classList.add('active');
            }
        });
    });

    // Swipe gestures for day navigation
    let touchStartX = 0;
    document.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
    });

    document.addEventListener('touchend', (e) => {
        const touchEndX = e.changedTouches[0].clientX;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                changeDay(1); // Swipe left = next day
            } else {
                changeDay(-1); // Swipe right = previous day
            }
        }
    });
}

function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js')
            .then(() => console.log('Service Worker registered'))
            .catch(err => console.log('SW registration failed:', err));
    }
}

// Start the app
init();
