// 🔽 СОРТИРОВКА
const sortBtn = document.querySelector('.sort-btn');
const dropdown = document.querySelector('.sort-dropdown');

if (sortBtn && dropdown) {
    sortBtn.addEventListener('click', () => {
        dropdown.style.display =
            dropdown.style.display === 'block' ? 'none' : 'block';
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.sort')) {
            dropdown.style.display = 'none';
        }
    });
}


// 🔥 ПЕРЕДАЧА ТОВАРА
function orderProduct(button) {
    const card = button.closest('.door-card');

    const title = card.querySelector('h3').innerText;
    const price = card.querySelector('p').innerText;
    const img = card.querySelector('img').src;

    const product = {
        title: title,
        price: price,
        img: img
    };

    localStorage.setItem('orderProduct', JSON.stringify(product));

    window.location.href = 'order.html';
}


// MODAL

function initModal() {
    const openBtn = document.getElementById('openModal');
    const openBtnAlt = document.getElementById('openModalBtn');
    const modal = document.getElementById('modal');
    const closeBtn = document.getElementById('closeModal');

    if (!modal || !closeBtn) return;

    // открыть из хедера
    if (openBtn) {
        openBtn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.add('active');
        });
    }

    // открыть по кнопке "Оставить заявку"
    if (openBtnAlt) {
        openBtnAlt.addEventListener('click', () => {
            modal.classList.add('active');
        });
    }

    // закрыть по крестику
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    // закрыть по клику вне окна
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
}


// бургер

const burger = document.querySelector('.burger');
const menu = document.querySelector('.burger-menu');

if (burger && menu) {
    let isOpen = false;

    // открыть/закрыть по клику
    burger.addEventListener('click', (e) => {
        e.stopPropagation();
        isOpen = !isOpen;
        burger.classList.toggle('open', isOpen);
    });

    // закрыть по клику вне
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.burger')) {
            isOpen = false;
            burger.classList.remove('open');
        }
    });
}


// =====СКРИПТ ДЛЯ ОТЗЫВОВ=====
document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".review-card");

    cards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add("show");
        }, index * 200); // по очереди
    });
});

// ========СКРИПТ ДЛЯ ПОИСКА===========
function initSearch() {
    const input = document.querySelector('.search-input');
    const cards = document.querySelectorAll('.door-card');

    if (!input || !cards.length) return;

    input.addEventListener('input', () => {
        const value = input.value.toLowerCase().trim();

        cards.forEach(card => {
            const title = card.querySelector('h3')?.innerText.toLowerCase() || '';
            const price = card.querySelector('p')?.innerText.toLowerCase() || '';
            const imgAlt = card.querySelector('img')?.alt?.toLowerCase() || '';

            const match =
                title.includes(value) ||
                price.includes(value) ||
                imgAlt.includes(value);

            card.style.display = match ? 'flex' : 'none';
        });
    });
}

document.addEventListener("DOMContentLoaded", () => {
    initSearch();
});


// ❤️ Избранное и корзина
// =========================
// ИЗБРАННОЕ И КОРЗИНА
// =========================

function getProductData(card) {

    return {
        title: card.querySelector('h3').innerText,
        price: card.querySelector('p').innerText,
        img: card.querySelector('img').src
    };
}


// ===== ОБНОВЛЕНИЕ СЧЕТЧИКОВ =====

function updateCounts() {

    const favorites =
        JSON.parse(localStorage.getItem('favorites')) || [];

    const cart =
        JSON.parse(localStorage.getItem('cart')) || [];

    const favoriteCount =
        document.getElementById('favoriteCount');

    const cartCount =
        document.getElementById('cartCount');

    if (favoriteCount) {
        favoriteCount.innerText = favorites.length;
    }

    if (cartCount) {
        cartCount.innerText = cart.length;
    }
}


// ===== КЛИКИ =====

document.addEventListener('click', (e) => {

    // ❤️ ИЗБРАННОЕ
    const favoriteBtn =
        e.target.closest('.favorite-btn');

    if (favoriteBtn) {

        const card =
            favoriteBtn.closest('.door-card');

        const product =
            getProductData(card);

        let favorites =
            JSON.parse(localStorage.getItem('favorites')) || [];

        const exists =
            favorites.find(item => item.title === product.title);

        // удалить
        if (exists) {

            favorites =
                favorites.filter(item =>
                    item.title !== product.title
                );

            favoriteBtn.classList.remove('active');

        } else {

            favorites.push(product);

            favoriteBtn.classList.add('active');
        }

        localStorage.setItem(
            'favorites',
            JSON.stringify(favorites)
        );

        updateCounts();
    }


    // 🛒 КОРЗИНА
    const cartBtn =
        e.target.closest('.cart-btn');

    if (cartBtn) {

        const card =
            cartBtn.closest('.door-card');

        const product =
            getProductData(card);

        let cart =
            JSON.parse(localStorage.getItem('cart')) || [];

        const exists =
            cart.find(item => item.title === product.title);

        // удалить
        if (exists) {

            cart =
                cart.filter(item =>
                    item.title !== product.title
                );

            cartBtn.classList.remove('active');

        } else {

            cart.push(product);

            cartBtn.classList.add('active');
        }

        localStorage.setItem(
            'cart',
            JSON.stringify(cart)
        );

        updateCounts();
    }
});


// ===== ВОССТАНОВЛЕНИЕ КНОПОК =====

function restoreButtons() {

    const favorites =
        JSON.parse(localStorage.getItem('favorites')) || [];

    const cart =
        JSON.parse(localStorage.getItem('cart')) || [];

    const cards =
        document.querySelectorAll('.door-card');

    cards.forEach(card => {

        const title =
            card.querySelector('h3').innerText;

        const favoriteBtn =
            card.querySelector('.favorite-btn');

        const cartBtn =
            card.querySelector('.cart-btn');

        // ❤️
        if (
            favorites.find(item => item.title === title)
        ) {
            favoriteBtn?.classList.add('active');
        }

        // 🛒
        if (
            cart.find(item => item.title === title)
        ) {
            cartBtn?.classList.add('active');
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {

    updateCounts();
    restoreButtons();

});



// =========================
// AUTH
// =========================

function initAuth() {

    const authModal = document.getElementById('authModal');

    const openAuth = document.getElementById('openAuth');
    const closeAuth = document.getElementById('closeAuth');

    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    const showRegister = document.getElementById('showRegister');
    const showLogin = document.getElementById('showLogin');

    const registerBtn = document.getElementById('registerBtn');
    const loginBtn = document.getElementById('loginBtn');

    if (!authModal) return;

    // открыть
openAuth?.addEventListener('click', (e) => {

    e.preventDefault();

    const isLogged =
        openAuth.dataset.logged === "true";

    // если вошел → выход
    if (isLogged) {

        const exit =
            confirm('Выйти из аккаунта?');

        if (exit) {

            localStorage.removeItem('loggedIn');

            updateProfileUI();
        }

        return;
    }

    // если не вошел → открыть окно
    authModal.classList.add('active');
});

    // закрыть
    closeAuth?.addEventListener('click', () => {
        authModal.classList.remove('active');
    });

    // вне окна
    window.addEventListener('click', (e) => {
        if (e.target === authModal) {
            authModal.classList.remove('active');
        }
    });

    // показать регистрацию
    showRegister?.addEventListener('click', () => {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
    });

    // показать вход
    showLogin?.addEventListener('click', () => {
        registerForm.style.display = 'none';
        loginForm.style.display = 'block';
    });

    // регистрация
    registerBtn?.addEventListener('click', () => {

        const username =
            document.getElementById('registerUsername').value;

        const password =
            document.getElementById('registerPassword').value;

        if (!username || !password) {
            alert('Заполните поля');
            return;
        }

        const user = {
            username,
            password
        };

        localStorage.setItem('user', JSON.stringify(user));

        alert('Регистрация успешна');

        registerForm.style.display = 'none';
        loginForm.style.display = 'block';
    });

    // вход
    loginBtn?.addEventListener('click', () => {

        const username =
            document.getElementById('loginUsername').value;

        const password =
            document.getElementById('loginPassword').value;

        const user =
            JSON.parse(localStorage.getItem('user'));

        if (!user) {
            alert('Пользователь не найден');
            return;
        }

        if (
            username === user.username &&
            password === user.password
        ) {

            localStorage.setItem('loggedIn', 'true');

            authModal.classList.remove('active');

            updateProfileUI();

        } else {
            alert('Неверный логин или пароль');
        }
    });

    updateProfileUI();
}


// =========================
// UI ПРОФИЛЯ
// =========================

function updateProfileUI() {

    const profileBtn =
        document.getElementById('openAuth');

    const user =
        JSON.parse(localStorage.getItem('user'));

    const isLoggedIn =
        localStorage.getItem('loggedIn');

    if (!profileBtn) return;

    // если вошел
if (user && isLoggedIn === 'true') {

    profileBtn.innerHTML =
        `<i class="fas fa-user-check"></i>`;

    profileBtn.title = user.username;

    profileBtn.dataset.logged = "true";

} else {

    profileBtn.innerHTML =
        `<i class="fas fa-user"></i>`;

    profileBtn.dataset.logged = "false";
}
}