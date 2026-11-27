// === ЗАВДАННЯ 1: Обробка подій <BODY> ===
function logBodyEvent(message) {
    const logBox = document.getElementById('bodyLog');
    if (logBox) {
        const time = new Date().toLocaleTimeString();
        logBox.innerHTML += `[${time}] ${message}<br>`;
        logBox.scrollTop = logBox.scrollHeight;
    }
}

// === ЗАВДАННЯ 2: Обробка подій для тегів H1, H2, B, I ===
function handleTagClick(element, tagName) {
    element.style.backgroundColor = '#ffeaa7';
    element.style.color = '#d63031';
    document.getElementById('tagStatus').innerHTML = 
        `<strong>Подія onclick:</strong> Ви клікнули на тег &lt;${tagName}&gt;. Колір тексту змінено на червоний.`;
}

function handleTagDblClick(element, tagName) {
    element.style.fontStyle = element.style.fontStyle === 'italic' ? 'normal' : 'italic';
    element.style.borderBottom = '2px solid #0984e3';
    document.getElementById('tagStatus').innerHTML = 
        `<strong>Подія ondblclick:</strong> Подвійний клік по тегу &lt;${tagName}&gt;. Додано підкреслення.`;
}

function handleTagOver(element) {
    element.style.backgroundColor = '#dfe6e9';
    document.getElementById('tagStatus').innerHTML = 
        `<strong>Подія onmouseover:</strong> Курсор наведено на елемент &lt;${element.tagName}&gt;.`;
}

function handleTagOut(element) {
    element.style.backgroundColor = 'transparent';
    document.getElementById('tagStatus').innerHTML = 
        `<strong>Подія onmouseout:</strong> Курсор покинув елемент &lt;${element.tagName}&gt;.`;
}

// === ЗАВДАННЯ 3.1 (Варіант 1): Тип поточного браузера ===
function runBrowserTask() {
    const output = document.getElementById('browserOutput');
    
    // Визначаємо назву браузера за userAgent
    const ua = navigator.userAgent;
    let browserName = "Невідомий браузер";
    if (ua.indexOf("Firefox") > -1) browserName = "Mozilla Firefox";
    else if (ua.indexOf("Edg") > -1) browserName = "Microsoft Edge";
    else if (ua.indexOf("Chrome") > -1) browserName = "Google Chrome / Chromium";
    else if (ua.indexOf("Safari") > -1) browserName = "Apple Safari";
    else if (ua.indexOf("Opera") > -1 || ua.indexOf("OPR") > -1) browserName = "Opera";

    const info = [
        `Визначений браузер: ${browserName}`,
        `Кодова назва (appCodeName): ${navigator.appCodeName}`,
        `Назва додатку (appName): ${navigator.appName}`,
        `Платформа ОС (platform): ${navigator.platform}`,
        `Мова браузера (language): ${navigator.language}`,
        `User-Agent: ${ua}`
    ].join('\n');

    output.value = info;
}

// === ЗАВДАННЯ 4: Обробка подій миші для малюнків ===
function imgMouseOver(img) {
    img.style.transform = 'scale(1.08)';
    img.style.borderColor = '#e67e22';
    document.getElementById('imgStatus').innerHTML = '<strong>onmouseover:</strong> Зображення збільшено при наведенні.';
}

function imgMouseOut(img) {
    img.style.transform = 'scale(1)';
    img.style.borderColor = '#ccc';
    document.getElementById('imgStatus').innerHTML = '<strong>onmouseout:</strong> Розмір зображення відновлено.';
}

function imgClick(img, name) {
    alert(`Ви натиснули лівою кнопкою миші на ${name}!`);
    document.getElementById('imgStatus').innerHTML = `<strong>onclick:</strong> Клік по ${name}.`;
}

function imgMouseDown(img) {
    img.style.opacity = '0.6';
    document.getElementById('imgStatus').innerHTML = '<strong>onmousedown:</strong> Кнопку миші затиснуто на зображенні.';
}

function imgMouseUp(img) {
    img.style.opacity = '1';
    document.getElementById('imgStatus').innerHTML = '<strong>onmouseup:</strong> Кнопку миші відпущено.';
}

function imgDblClick(img, name) {
    img.style.borderRadius = img.style.borderRadius === '50%' ? '6px' : '50%';
    document.getElementById('imgStatus').innerHTML = `<strong>ondblclick:</strong> Змінено форму рамки для ${name}.`;
}

// === ЗАВДАННЯ 5.1 та 5.2.1 (Варіант 1): Пошук слів регулярними виразами ===
function runRegexTask() {
    const text = document.getElementById('inputText').value;
    const output = document.getElementById('regexOutput');

    // 5.1. Знайти всі слова (підтримка українських, латинських літер та апострофа)
    const allWords = text.match(/[a-zA-Zа-яА-ЯіІїЇєЄґҐ'’]+/g) || [];

    // 5.2.1. Слова, які починаються на 'р' та закінчуються на 'и', АБО починаються на 'а' та закінчуються на 'а'
    // Використовуємо прапорець 'gi' (глобальний пошук без урахування регістру)
    const regexR_Y = /(?:^|[^a-zA-Zа-яА-ЯіІїЇєЄґҐ'’])(р[a-zA-Zа-яА-ЯіІїЇєЄґҐ'’]*и)(?=$|[^a-zA-Zа-яА-ЯіІїЇєЄґҐ'’])/gi;
    const regexA_A = /(?:^|[^a-zA-Zа-яА-ЯіІїЇєЄґҐ'’])([аa][a-zA-Zа-яА-ЯіІїЇєЄґҐ'’]*[аa])(?=$|[^a-zA-Zа-яА-ЯіІїЇєЄґҐ'’])/gi;

    const wordsR_Y = [...text.matchAll(regexR_Y)].map(m => m[1]);
    const wordsA_A = [...text.matchAll(regexA_A)].map(m => m[1]);

    output.value = [
        `5.1. Загальна кількість слів у тексті: ${allWords.length}`,
        `--------------------------------------------------`,
        `5.2.1 (а). Слова на «р...и» (${wordsR_Y.length}): ${wordsR_Y.length ? wordsR_Y.join(', ') : 'не знайдено'}`,
        `5.2.1 (б). Слова на «а...а» (${wordsA_A.length}): ${wordsA_A.length ? wordsA_A.join(', ') : 'не знайдено'}`
    ].join('\n');
}

// === ЗАВДАННЯ 6.1 (Варіант 1): Побудова масиву B з додатних елементів масиву A ===
function runArrayTask() {
    const rawInput = document.getElementById('arrayInput').value;
    const output = document.getElementById('arrayOutput');

    // Перетворюємо рядок у масив чисел A
    const arrayA = rawInput
        .split(',')
        .map(item => Number(item.trim()))
        .filter(num => !isNaN(num));

    // Будуємо масив B, що містить усі додатні елементи (> 0)
    const arrayB = [];
    for (let i = 0; i < arrayA.length; i++) {
        if (arrayA[i] > 0) {
            arrayB.push(arrayA[i]);
        }
    }

    output.value = [
        `Вихідний масив A (розмір N = ${arrayA.length}): [${arrayA.join(', ')}]`,
        `Отриманий масив B з додатних елементів (розмір = ${arrayB.length}): [${arrayB.join(', ')}]`
    ].join('\n');
}