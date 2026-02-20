// Варианты интерактивных элементов по Индивидуальному проекту по JavaScript (Домашнее задание 11. Индивидуальный проект)

// Модальное окно. При нажатии на кнопку открывается окно с текстом и кнопкой закрытия.
// Слайдер изображений. Переключение изображений с помощью кнопок или автоматическое пролистывание.
// Динамическое добавление элементов. Создание нового элемента списка по нажатию на кнопку с последующим его удалением или редактированием.
// Форма с валидацией. Проверка правильности введённых данных(например, email и пароль) с выводом соответствующих сообщений об ошибках.
// Плавный переход по ссылкам. При нажатии на элементы навигации страница плавно прокручивается к нужному разделу.
// Эти примеры приведены для вдохновения.Вы можете добавлять абсолютно любые интерактивные элементы, которые соответствуют вашим идеям и демонстрируют ваши навыки.



// Слайдер изображений (хиро-секция). Позволяет переключать изображения с помощью кнопок и точек навигации
// Исполнение пункта: "Слайдер изображений. Переключение изображений с помощью кнопок или автоматическое пролистывание."

const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let current = 0;

function showSlide(index) {
  slides.forEach((s, i) => s.classList.toggle('active', i === index));
  dots.forEach((d, i) => d.classList.toggle('active', i === index));
}

document.querySelector('.prev').addEventListener('click', () => {
  current = (current - 1 + slides.length) % slides.length;
  showSlide(current);
});

document.querySelector('.next').addEventListener('click', () => {
  current = (current + 1) % slides.length;
  showSlide(current);
});

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    current = i;
    showSlide(current);
  });
});


// слайдер в блоке "Преимущества". Переключает карточки преимуществ с помощью кнопок.
// Исполнение пункта: "Слайдер изображений. Переключение изображений с помощью кнопок или автоматическое пролистывание."

const advSlides = document.querySelectorAll(".advantages-slide");
let advIndex = 0;

function showAdvSlide(index) {
    advSlides.forEach((slide, i) => {
        slide.classList.toggle("active", i === index);
    });
}

document.querySelector(".advantages-prev").addEventListener("click", () => {
    advIndex = (advIndex - 1 + advSlides.length) % advSlides.length;
    showAdvSlide(advIndex);
});

document.querySelector(".advantages-next").addEventListener("click", () => {
    advIndex = (advIndex + 1) % advSlides.length;
    showAdvSlide(advIndex);
});


// начальный показ
showAdvSlide(advIndex);



// Модальные окна. Открываются при клике на кнопку "Подробнее" и закрываются по крестику или клику вне модального окна.
// Исполнение пункта: "Модальное окно. При нажатии на кнопку открывается окно с текстом и кнопкой закрытия."


const modals = document.querySelectorAll('.modal');
const buttons = document.querySelectorAll('.more-btn');
const closes = document.querySelectorAll('.close');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const modalId = btn.getAttribute('data-modal');
    document.getElementById(modalId).classList.remove('hidden');
  });
});

closes.forEach(close => {
  close.addEventListener('click', () => {
    close.closest('.modal').classList.add('hidden');
  });
});

modals.forEach(modal => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.add('hidden');
    }
  });
});



// Аккордеон в блоке "Возможности". Позволяет разворачивать и сворачивать содержимое по клику на заголовок или в клик "Х".
// Исполнение пункта: "Эти примеры приведены для вдохновения.Вы можете добавлять абсолютно любые интерактивные элементы, которые соответствуют вашим идеям и демонстрируют ваши навыки."

function initAccordion(header) {
    header.addEventListener("click", () => {
        const item = header.parentElement;
        const content = item.querySelector(".accordion-content");

        header.classList.toggle("active");

        if (header.classList.contains("active")) {
            content.style.maxHeight = content.scrollHeight + "px";
        } else {
            content.style.maxHeight = null;
        }
    });
}

document.querySelectorAll(".accordion-header").forEach(initAccordion);




// Добавление нового пункта в блоке "Возможности". Создает новый элемент с заголовком и описанием, добавляет кнопки редактирования и удаления.
// Исполнение пункта: "Динамическое добавление элементов. Создание нового элемента списка по нажатию на кнопку с последующим его удалением или редактированием."


let currentEditItem = null;

const addBtn = document.getElementById("addFeatureBtn");
addBtn.addEventListener("click", () => {
  const inputTitle = document.getElementById("newFeature");
  const inputDesc = document.getElementById("newDescription");
  const title = inputTitle.value.trim();
  const desc = inputDesc.value.trim();

  if (title && desc) {
    const accordion = document.getElementById("accordion");

    const newItem = document.createElement("div");
    newItem.classList.add("accordion-item");
      newItem.innerHTML = `
          <button class="accordion-header">
            <span>${title}</span>
            <span class="accordion-icon">+</span>
          </button>
          <div class="accordion-content">
            <ul>
              <li><p>${desc}</p></li>
            </ul>
            <div class="accordion-actions">
              <button class="edit-btn">Редактировать</button>
              <button class="delete-btn">Удалить</button>
            </div>
          </div>
    `;


    accordion.appendChild(newItem);

    initAccordion(newItem.querySelector(".accordion-header"));

    const editBtn = newItem.querySelector(".edit-btn");
    const deleteBtn = newItem.querySelector(".delete-btn");


    // Редактирование пункта

    editBtn.addEventListener("click", () => {
        currentEditItem = newItem;

        const currentTitle = newItem.querySelector(".accordion-header span").textContent;
        const currentDesc = newItem.querySelector(".accordion-content p").textContent;

        document.getElementById("editTitle").value = currentTitle;
        document.getElementById("editDesc").value = currentDesc;

        document.getElementById("editModal").classList.remove("hidden");
    });

    // Удаление пункта

    deleteBtn.addEventListener("click", () => {
      accordion.removeChild(newItem);
      });

    inputTitle.value = "";
    inputDesc.value = "";
  }
});



// Модальное окно редактирования в блоке "Возможности". Динамическое добавление нового пункта аккордеона
// Исполнение пункта: "Модальное окно. При нажатии на кнопку открывается окно с текстом и кнопкой закрытия."


const editModal = document.getElementById("editModal");
const closeEditModal = editModal.querySelector(".edit-close");
const saveEditBtn = document.getElementById("saveEditBtn");

closeEditModal.addEventListener("click", () => {
  editModal.classList.add("hidden");
});

window.addEventListener("click", (e) => {
  if (e.target === editModal) {
    editModal.classList.add("hidden");
  }
});

saveEditBtn.addEventListener("click", () => {
  if (currentEditItem) {
    const newTitle = document.getElementById("editTitle").value.trim();
    const newDesc = document.getElementById("editDesc").value.trim();

    if (newTitle) {
      currentEditItem.querySelector(".accordion-header span").textContent = newTitle;
    }
    if (newDesc) {
      currentEditItem.querySelector(".accordion-content p").textContent = newDesc;
    }
  }
  editModal.classList.add("hidden");
});





//Форма с валидацией. Проверяет почту, телефон и сообщение. При успешной отправке показывает модальное окно.
// Исполнение пункта: "Форма с валидацией. Проверка правильности введённых данных (например, email и пароль) с выводом соответствующих сообщений об ошибках."

const form = document.getElementById("feedback-form");
const successModal = document.getElementById("successModal");
const closeSuccess = successModal.querySelector(".close");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    let isValid = true;

    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const message = document.getElementById("message");

    const emailError = document.getElementById("email-error");
    const phoneError = document.getElementById("phone-error");
    const messageError = document.getElementById("message-error");

    // Сброс ошибок
    [email, phone, message].forEach(el => el.classList.remove("error"));

    // Проверка почты
    const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

    if (!email.value.trim()) {
        emailError.textContent = "Введите email";
        email.classList.add("error");
        isValid = false;
    } else if (!emailPattern.test(email.value.trim())) {
        emailError.textContent = "Некорректный email (только латиница)";
        email.classList.add("error");
        isValid = false;
    } else {
        emailError.textContent = "";
    }

    // Проверка телефона (+7 или 8 и 10 цифр)
    const phonePattern = /^(?:\+7|8)\d{10}$/;

    if (!phone.value.trim()) {
        phoneError.textContent = "Введите телефон";
        phone.classList.add("error");
        isValid = false;
    } else if (!phonePattern.test(phone.value.trim())) {
        phoneError.textContent = "Введите номер телефона в формате +71111111111 или 81111111111";
        phone.classList.add("error");
        isValid = false;
    } else {
        phoneError.textContent = "";
    }

    // Проверка сообщения. Минимальное количество символов 5
    if (!message.value.trim()) {
        messageError.textContent = "Введите сообщение";
        message.classList.add("error");
        isValid = false;
    } else if (message.value.trim().length < 5) {
        messageError.textContent = "Сообщение слишком короткое";
        message.classList.add("error");
        isValid = false;
    } else {
        messageError.textContent = "";
    }

    // Если все отлично, тогда инсцинирует отправку якобы и показывает модальное окно
    if (isValid) {
        form.reset();
        successModal.classList.remove("hidden");
    }
});

// Закрытие модалки
closeSuccess.addEventListener("click", () => {
    successModal.classList.add("hidden");
});

window.addEventListener("click", (e) => {
    if (e.target === successModal) {
        successModal.classList.add("hidden");
    }
});




// Улучшение навбара
// Исполнение пункта: "Плавный переход по ссылкам. При нажатии на элементы навигации страница плавно прокручивается к нужному разделу."
const navLinks = document.querySelectorAll('.nav-links a');

// При клике делается активным
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// При скролле подсвечивается секция
window.addEventListener('scroll', () => {
    let currentSection = "";

    document.querySelectorAll("section").forEach(section => {
        const sectionTop = section.offsetTop - 80; // учитываем высоту навбара
        const sectionHeight = section.offsetHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href").includes(currentSection)) {
            link.classList.add("active");
        }
    });
});


// резюмируя:
// в проекте реализованы:
// 5 модальных окон по 2 логике
// 2 слайдера изображений
// 1 динамическое добавление элементов
// 1 форма с валидацией
// 1 плавный переход по страницам
// 4(n) интерактивный элемент аккардеон