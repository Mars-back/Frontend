const button = document.getElementById("download");
const status = document.getElementById("status");
const users = document.getElementById("users");

button.addEventListener("click", function () {
    button.disabled = true;
    status.textContent = "Loading...";
    users.textContent = "";

    fetch("https://randomuser.me/api/?results=10")
        .then(function (response) {
            if (!response.ok) {
                throw new Error("HTTP error");
            }

            return response.json();
        })
        .then(function (data) {
            if (data.error) {
                throw new Error(data.error);
            }

            data.results.forEach(function (user) {
                const card = document.createElement("div");
                card.className = "user";

                const image = document.createElement("img");
                image.src = user.picture.large;
                image.alt = "User photo";
                card.append(image);

                const fields = [
                    "Country: " + user.location.country,
                    "Postcode: " + user.location.postcode,
                    "Phone: " + user.phone,
                    "Name: " + user.name.first + " " + user.name.last
                ];

                fields.forEach(function (field) {
                    const p = document.createElement("p");
                    p.textContent = field;
                    card.append(p);
                });

                users.append(card);
            });

            status.textContent = "success!";
        })
        .catch(function () {
            status.textContent = "Error!";
        })
        .finally(function () {
            button.disabled = false;
        });
});
