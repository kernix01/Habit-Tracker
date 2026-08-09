let habits = JSON.parse(localStorage.getItem('habits')) || [];

const habitForm = document.querySelector('#habit-form');
const habitInput = document.querySelector('#habit-input');
const themeToggle = document.querySelector('#theme-toggle');
const habitsContainer = document.querySelector('#habits-container');

const savedTheme = localStorage.getItem('theme');

if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
}

habitForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (habitInput.value.trim() === "") {
        console.log("Поле пустое");
        renderHabits();
    } else {
        const newHabit = {
            id: Date.now(),
            name: habitInput.value,
            days: [false, false, false, false, false, false, false]
        };
        
        habits.push(newHabit);
        
        console.log(habits);

        habitInput.value = "";
        renderHabits();
        localStorage.setItem('habits', JSON.stringify(habits));
    }
});

const renderHabits = () => {
    // Очишаем контейнер чтобы старые карточки не дублировались
    habitsContainer.innerHTML = '';

    // перебираем массив привычек стрелочной функцей
    habits.forEach((habit) => {

        // Создаем в памяти браузера пустую коробку div для карточки
        const habitCard = document.createElement('div');
        habitCard.classList.add('habit-card');
        // Массив с названием дней для генерации кнопок
        const daysNames = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
        // Стрелочной функцией перебираем дни и создаем кнопки
        const daysHtml = daysNames.map((name, idx) => {
            // Проверяем если в обьекте habit.days(idx) лежит true, добавляем класс 'active'
            const isActive = habit.days[idx] ? 'active' : '';
            // Возвращаем готовую кнопку с нужным дата-атрибутами
            return `<button class="day-btn ${isActive}" data-habit-id="${habit.id}" data-day-idx="${idx}">${name}</button>`
        }).join(''); // Склеиваем массив кнопок в одну большую строку 

        
        habitCard.innerHTML = `
    <div class="habit-title">${habit.name}</div>
    <div class="days-row">
         ${daysHtml}
    </div>
        `;

        // выкладываем готовую карточку на страницу внутрь контейнера
        habitsContainer.appendChild(habitCard)
    });

    
};

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');

    if (currentTheme === "dark") {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    }
});

habitsContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('day-btn')) {

        const habitId = Number(e.target.dataset.habitId);
        const dayIndex = Number(e.target.dataset.dayIdx);

        const foundHabit = habits.find(h => h.id === habitId);

        if (foundHabit) {
            foundHabit.days[dayIndex] = !foundHabit.days[dayIndex];
        }

        renderHabits();
        localStorage.setItem('habits', JSON.stringify(habits));
    }
});

renderHabits();