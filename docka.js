const tickets = [
    {
        title: "Проектор не включается",
        room: "203",
        category: "Оборудование",
        done: false
    },
    {
        title: "Не закрывается окно",
        room: "105",
        category: "Аудитория",
        done: false
    },
    {
        title: "В коридоре не горит свет",
        room: "Коридор, 2-й этаж",
        category: "Другое",
        done: true
    }
];

const titleInput = document.getElementById('title');
const roomInput = document.getElementById('room');
const categoryInput = document.getElementById('category');
const addButton = document.getElementById('addButton');
const message = document.getElementById('message');
const ticketsList = document.getElementById('tickets');
const onlyOpen = document.getElementById('onlyOpen');
const onlyDone = document.getElementById('onlyDone');
const filterCategory = document.getElementById('filterCategory');

function renderTickets() {
    ticketsList.textContent = "";

    if (tickets.length === 0) {
        ticketsList.textContent = "Заявок пока нет";
        return;
    }

    let count = 0;

    for (let i = 0; i < tickets.length; i++) {
        if (onlyOpen.checked && tickets[i].done === true) continue;
        if (onlyDone.checked && tickets[i].done === false) continue;
        if (filterCategory.value !== "" && tickets[i].category !== filterCategory.value) continue;

        count++;

        const index = i;
        const ticketData = tickets[i];

        const ticket = document.createElement("div");
        ticket.className = "ticket";

        const title = document.createElement("h3");
        title.textContent = ticketData.title;

        const room = document.createElement("p");
        room.textContent = "Место: " + ticketData.room;

        const category = document.createElement("p");
        category.textContent = "Категория: " + ticketData.category;

        const ticketStatus = document.createElement("p");

        if (ticketData.done === true) {
            ticketStatus.textContent = "Выполнена";
            ticketStatus.className = "completed";
        } else {
            ticketStatus.textContent = "Открыта";
            ticketStatus.className = "open";

            const doneButton = document.createElement("button");
            doneButton.textContent = "Выполнить";
            doneButton.addEventListener("click", function () {
                tickets[index].done = true;
                renderTickets();
            });
            ticket.append(doneButton);
        }

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Удалить";
        deleteButton.addEventListener("click", function () {
            tickets.splice(index, 1);
            renderTickets();
        });

        ticket.append(title);
        ticket.append(room);
        ticket.append(category);
        ticket.append(ticketStatus);
        ticket.append(deleteButton);

        ticketsList.append(ticket);
    }

    if (count === 0) {
        if (onlyOpen.checked && filterCategory.value === "") {
            ticketsList.textContent = "Открытых заявок нет";
        } else if (onlyDone.checked && filterCategory.value === "") {
            ticketsList.textContent = "Выполненных заявок нет";
        } else {
            ticketsList.textContent = "Нет заявок по выбранным фильтрам";
        }
    }
}

addButton.addEventListener("click", function () {
    const title = titleInput.value.trim();
    const room = roomInput.value.trim();
    const category = categoryInput.value;

    if (title === "" || room === "" || category === "") {
        message.textContent = "Заполните все поля!";
        return;
    }

    const newTicket = {
        title: title,
        room: room,
        category: category,
        done: false
    };

    tickets.push(newTicket);

    titleInput.value = "";
    roomInput.value = "";
    categoryInput.value = "";
    message.textContent = "";

    renderTickets();
});

onlyOpen.addEventListener("change", function () {
    if (onlyOpen.checked) onlyDone.checked = false;
    renderTickets();
});

onlyDone.addEventListener("change", function () {
    if (onlyDone.checked) onlyOpen.checked = false;
    renderTickets();
});

filterCategory.addEventListener("change", renderTickets);

renderTickets();