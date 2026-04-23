const container = document.createElement("div");
container.className = "card-container";

const card = document.createElement("div");
card.className = "card";

const formContainer = document.createElement("div");
formContainer.className = "form-container";

const form = document.createElement("form");
form.className = "form";

const inputWrapper = document.createElement("div");
inputWrapper.className = "input-wrapper";

const input = document.createElement("input");
input.className = "input";
input.placeholder = "Tapşırıq yaz...";

const addBtn = document.createElement("button");
addBtn.className = "btn-add";
addBtn.textContent = "+";

const todosDiv = document.createElement("div");
todosDiv.className = "todos";

const ul = document.createElement("ul");
ul.className = "list-container";

document.body.append(container);
container.append(card);
card.append(formContainer, todosDiv);
formContainer.append(form);
form.append(inputWrapper);
inputWrapper.append(input, addBtn);
todosDiv.append(ul);

form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (input.value.trim() === "") return;

    const li = document.createElement("li");
    li.className = "list-item";

    const text = document.createElement("span");
    text.textContent = input.value;

    const btns = document.createElement("div");

    const doneBtn = document.createElement("button");
    doneBtn.textContent = "✔";
    doneBtn.className = "btn-done";

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "✖";
    removeBtn.className = "btn-remove";

    btns.append(doneBtn, removeBtn);
    li.append(text, btns);
    ul.append(li);

    doneBtn.addEventListener("click", () => {
        text.style.textDecoration = "line-through";
    });

    removeBtn.addEventListener("click", () => {
        li.remove();
    });

    input.value = "";
});