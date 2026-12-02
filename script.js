const projects = {
  palace: {
    title: "Дворцовая площадь",
    description: "Дворцовая площадь объединяет Зимний дворец и здание Главного штаба. В центре стоит Александровская колонна по проекту Огюста Монферрана. Остановитесь рядом с колонной и повернитесь вокруг, чтобы увидеть всю площадь.",
    highlights: [
      "На вершине колонны найдите фигуру ангела с крестом.",
      "Посмотрите на колесницу над аркой Главного штаба и на изгиб фасада по обе стороны от неё.",
      "Рассмотрите зелёно-белый фасад Зимнего дворца, где находится часть экспозиции Эрмитажа."
    ],
    photoAlt: "Дворцовая площадь с Александровской колонной и историческими зданиями",
    source: ["О площади на Visit Petersburg", "https://visit-petersburg.ru/route/tp-48-ansambl-tsentralnykh-ploshchadey/"]
  },
  horseman: {
    title: "Медный всадник",
    description: "Конный памятник Петру I открыли на Сенатской площади в 1782 году. Над ним работал французский скульптор Этьен Морис Фальконе. Каменную глыбу для постамента нашли в окрестностях Лахты. Она получила название Гром-камень.",
    highlights: [
      "Обойдите памятник сбоку, чтобы увидеть силуэт коня и всадника на наклонной скале.",
      "Попробуйте заметить змею под копытами коня.",
      "Со стороны набережной посмотрите на Неву, затем направляйтесь к Исаакиевскому собору."
    ],
    photoAlt: "Памятник Петру I на каменном постаменте на Сенатской площади",
    source: ["О памятнике в Музее городской скульптуры", "https://gmgs.ru/post/23228"]
  },
  isaac: {
    title: "Исаакиевский собор",
    description: "Исаакиевский собор построили по проекту Огюста Монферрана. Работы продолжались с 1818 по 1858 год. У собора четыре портика, а их 48 гранитных колонн поставили ещё до возведения стен.",
    highlights: [
      "С противоположной стороны Исаакиевской площади можно увидеть собор целиком, от ступеней до купола.",
      "Подойдите к портику, чтобы рассмотреть фактуру гранитных колонн и скульптуры над входом.",
      "Сравните, как выглядят колонны вблизи и как они обрамляют фасад издалека."
    ],
    photoAlt: "Портик с колоннами и золотой купол Исаакиевского собора",
    source: ["История строительства на сайте музея", "https://eng.cathedral.ru/ru/isaac/building"]
  }
};

const dialog = document.querySelector("#project-dialog");
const projectTitle = document.querySelector("#project-title");
const projectDescription = document.querySelector("#project-description");
const projectHighlights = document.querySelector("#project-highlights");
const projectPhoto = document.querySelector("#project-photo");
const projectSource = document.querySelector("#project-source");
for (const button of document.querySelectorAll(".project-open")) {
  button.addEventListener("click", () => {
    const project = projects[button.dataset.project];
    projectTitle.textContent = project.title;
    projectDescription.textContent = project.description;
    projectHighlights.replaceChildren(...project.highlights.map(text => {
      const item = document.createElement("li");
      item.textContent = text;
      return item;
    }));
    const cardPhoto = button.querySelector("img");
    projectPhoto.onerror = cardPhoto.dataset.fallback ? () => {
      projectPhoto.onerror = null;
      projectPhoto.src = cardPhoto.dataset.fallback;
    } : null;
    projectPhoto.src = cardPhoto.src;
    projectPhoto.alt = project.photoAlt;
    const [label, url] = project.source;
    projectSource.textContent = label;
    projectSource.href = url;
    dialog.showModal();
    dialog.scrollTop = 0;
  });
}

const navigation = document.querySelectorAll("nav a");
function updateNavigation() {
  const section = location.hash || "#home";
  for (const link of navigation) {
    if (link.hash === section) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
window.addEventListener("hashchange", updateNavigation);
updateNavigation();

const form = document.querySelector("#feedback");
const email = form.elements.email;
const nameInput = form.elements.name;
const message = form.elements.message;
const status = document.querySelector("#feedback-status");
for (const field of [nameInput, email, message]) {
  field.addEventListener("input", () => {
    field.setCustomValidity("");
    status.textContent = "";
  });
}
email.addEventListener("invalid", () => {
  email.setCustomValidity("Укажите email в формате name@example.com.");
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  nameInput.setCustomValidity(nameInput.value.trim() ? "" : "Введите имя.");
  email.setCustomValidity(email.value.includes("@") ? "" : "Добавьте в email символ @.");
  message.setCustomValidity(message.value.trim() ? "" : "Введите сообщение.");
  if (!form.reportValidity()) return;
  try {
    const entries = JSON.parse(localStorage.getItem("kontur-feedback") ?? "[]");
    entries.push(Object.fromEntries(
      [...new FormData(form)].map(([field, value]) => [field, value.trim()])
    ));
    localStorage.setItem("kontur-feedback", JSON.stringify(entries));
    form.reset();
    status.textContent = "Сообщение сохранено в этом браузере.";
  } catch {
    status.textContent = "Сохранить сообщение не удалось. Данные остались в форме.";
  }
});
