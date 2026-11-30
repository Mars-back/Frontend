
const form = document.getElementById("form");

const patterns = {
    name: /^[А-ЯІЇЄҐа-яіїєґ]+(?:['’-][А-ЯІЇЄҐа-яіїєґ]+)* [А-ЯІЇЄҐ]\.[А-ЯІЇЄҐ]\.$/,
    group: /^[А-ЯІЇЄҐA-Z]{2}-\d{2}$/,
    card: /^[А-ЯІЇЄҐA-Z]{2}\s*№\s*\d{6}$/,
    birthday: /^(0[1-9]|[12]\d|3[01])\.(0[1-9]|1[0-2])\.[1-9]\d{3}$/,
    email: /^[a-z0-9]+(?:[._%+-][a-z0-9]+)*@(?:[a-z0-9]+(?:-[a-z0-9]+)*\.)+[a-z]{2,}$/i
};


form.addEventListener("submit", function (event) {
    event.preventDefault();

    let valid = true;

    for (const id in patterns) {
        const input = document.getElementById(id);
        let correct = patterns[id].test(input.value);

        if (id === "birthday" && correct) {
            const [day, month, year] = input.value.split(".").map(Number);
            correct = day <= new Date(year, month, 0).getDate();
        }

        input.classList.toggle("error", !correct);

        if (!correct) {
            valid = false;
        }
    }

    if (valid) {
        const data =
            "ПІБ: " + document.getElementById("name").value +
            "\nГрупа: " + document.getElementById("group").value +
            "\nID-card: " + document.getElementById("card").value +
            "\nДата народження: " + document.getElementById("birthday").value +
            "\nE-mail: " + document.getElementById("email").value;

        const result = window.open("", "_blank", "width=420,height=300");

        if (result) {
            result.document.title = "Введені дані";
            result.document.body.style.whiteSpace = "pre-line";
            result.document.body.textContent = data;
        } else {
            alert(data);
        }
    }
});

const table = document.querySelector("#table tbody");
const color = document.getElementById("color");

for (let i = 0; i < 6; i++) {
    const row = table.insertRow();

    for (let j = 0; j < 6; j++) {
        const cell = row.insertCell();
        cell.textContent = i * 6 + j + 1;
    }
}

const cell8 = table.rows[1].cells[1];

cell8.addEventListener("mouseover", function () {
    const randomColor = Math.floor(Math.random() * 16777216)
        .toString(16)
        .padStart(6, "0");

    cell8.style.backgroundColor = "#" + randomColor;
});

cell8.addEventListener("click", function () {
    cell8.style.backgroundColor = color.value;
});

cell8.addEventListener("dblclick", function () {
    for (let i = 0; i < 6; i++) {
        for (let j = 1; j < 6; j += 2) {
            table.rows[i].cells[j].style.backgroundColor = color.value;
        }
    }
});
