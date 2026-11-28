
fetch("profile.json")
    .then(response => response.json())
    .then(data => {
        document.getElementById("nimi").textContent =
            data.nimi + " " + data.perekonnanimi;

        document.getElementById("vanus").textContent =
            data.vanus;

        document.getElementById("email").textContent =
            data.kontaktEmail;
    })
    .catch(error => {
        console.error("Andmete laadimine ebaõnnestus:", error);
    });