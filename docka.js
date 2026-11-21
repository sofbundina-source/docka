const tickets = [
    {
        title: "Проектор не включается", 
        room: "203", 
        category: "Оборудорвание", 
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
]
const titleInput = documentgetElementById('title')
const roomInput = documentgetElementById('room')
const categoryInput = documentgetElementById('category')
const addButton = documentgetElementById('add')
const message = documentgetElementById('message')
const ticketsList = documentgetElementById('tisket')
const onlyOpen = documentgetElementById('onlyOpen')
const filterCategory = documentgetElementById('filterCategory')

function renderTickets() {
    ticketsList.textContent = ""
    if (tickets.length === 0)
    ticketsList.textContent = "Заявок пока нет"
    return
}
let count = 0
for (let i = 0; i < tickets.length; i++) {
    if (onlyOpen.checked && tickets[i].done === true) {
        continue
    }
    if (filterCategory.value !== "" && tickets[i].category !== filterCategory.value) {
        continue
    }

count ++;

const ticket = document.createElement.createElement("div");
ticket.className = "ticket";
const title = document.createElement("h3");
title.textContent = tickets[i].title;
const room = document.createElement("p");
room.textContent = "Место: " + tickets[i].room;
const category = document.createElement("p");
category.textContent = "Категория: " + tickets[i].category;
const ticketStatus = document.createElement("p");

if (tickets[i].done === true) {
ticketStatus.textContent = "Выполнена"
ticketStatus.className = "completed"
} else {
ticketStatus.textContent = "Открыта"
ticketStatus.className = "open"
const doneButton = document.createElement("button")
doneButton.textContent = "Выполнить"
doneButton.addEventListener("click", function() {
tickets[i].done = true;
renderTickets();
});
ticket.append(doneButton);
}
const doneButton = document.createElement("button");
doneButton.textContent = "Выполнить";
doneButton.addEventListener("click", function() {
tickets[i].done = true;
renderTickets();
});
ticket.append(doneButton);
}
const deleteButton = document.createElement("button");
deleteButton.textContent = "Удалить";

deleteButton.addEventListener("click", function() {
tickets.splice(i, 1);
renderTickets();
});

ticket.append(title);
ticket.append(room);
ticket.append(category);
ticket.append(ticketStatus);
ticket.append(deleteButton);

ticketsList.append(ticket);
if (count === 0) {
if (onlyOpen.checked && filterCategory.value === "") {
ticketsList.textContent = "Открытых заявок нет";
} else {
ticketsList.textContent = "Нет заявок по выбранным фильтрам";
}
}
addButton.addEventListener("click", function() {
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

onlyOpen.addEventListener("change", renderTickets);

filterCategory.addEventListener("change", renderTickets);

renderTickets();

