// WELCOME NAME
window.onload = function () {
    let userName = prompt("Masukkan Nama Anda:");
    if (userName && userName.trim() !== "") {
        document.getElementById("welcomeText").innerText =
            "Hi " + userName + ", Welcome To Website";
    }
};

// FORM VALIDATION
document.getElementById("messageForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let birthdate = document.getElementById("birthdate").value;
    let message = document.getElementById("messageText").value.trim();
    let gender = document.querySelector('input[name="gender"]:checked');

    if (name === "" || birthdate === "" || message === "" || !gender) {
        alert("Semua field wajib diisi!");
        return;
    }

    let currentTime = new Date().toLocaleString();

    document.getElementById("currentTime").innerText = currentTime;
    document.getElementById("resultName").innerText = name;
    document.getElementById("resultBirth").innerText = birthdate;
    document.getElementById("resultGender").innerText = gender.value;
    document.getElementById("resultMessage").innerText = message;

    this.reset();
});

// SMOOTH SCROLL (untuk browser lama)
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href'))
            .scrollIntoView({
                behavior: 'smooth'
            });
    });
});
