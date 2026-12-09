// Создаём элементы страницы и заполняем их данными из JSON.
function addText(container, text) {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    container.append(paragraph);
}

function addLink(container, text, url) {
    const paragraph = document.createElement("p");
    const link = document.createElement("a");
    link.textContent = text;
    link.href = url;
    paragraph.append(link);
    container.append(paragraph);
}

function showPerson(containerId, person) {
    const container = document.getElementById(containerId);
    container.className = 'person-info';
    const description = document.createElement('div');
    description.className = 'person-description';
    let photo;
    if (person.photo) {
        photo = document.createElement("img");
        photo.src = person.photo;
        photo.alt = person.name;
        photo.width = 200;
        photo.height = 200;
        photo.className = "author-photo";
    } else {
        photo = document.createElement("div");
        photo.className = "author-photo-placeholder";
        photo.setAttribute("role", "img");
        photo.setAttribute("aria-label", "Фотография пока не добавлена");
    }
    container.append(description, photo);
    addText(description, person.name);
    if (person.email) {
        addLink(description, person.email, "mailto:" + person.email);
    } else {
        addText(description, "Email не найден.");
    }
    return description;
}

async function loadAuthor() {
    const status = document.getElementById("author-status");

    try {
        const response = await fetch("data/author.json");
        if (!response.ok) {
            throw new Error("Не удалось загрузить файл данных");
        }
        const data = await response.json();
        if (!data.student || !data.program || !data.supervisor || !data.manager) {
            status.textContent = "Сведения об авторе и программе ещё не заполнены.";
            return;
        }

        const student = showPerson("student-info", data.student);
        addLink(student, "Контрольная работа №1", data.student.work1);
        addLink(student, "Контрольная работа №2", data.student.work2);

        const program = document.getElementById("program-info");
        addText(program, data.program.name);
        addText(program, data.program.description);
        addLink(program, "Официальная страница программы", data.program.url);

        const supervisor = showPerson("supervisor-info", data.supervisor);
        addLink(supervisor, "Страница руководителя", data.supervisor.url);

        const manager = showPerson("manager-info", data.manager);
        addLink(manager, "Страница менеджера", data.manager.url);

        document.getElementById("author-content").hidden = false;
        status.hidden = true;
    } catch (error) {
        status.textContent = "Не удалось загрузить сведения. Проверь файл data/author.json и открой сайт через локальный сервер.";
        console.error(error);
    }
}

loadAuthor();
