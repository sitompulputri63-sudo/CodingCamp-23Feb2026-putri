let userName = prompt("Please enter your name:");

if (userName !== null && userName.trim() !== "") {
    document.getElementById("username").innerText = userName;
} else {
    document.getElementById("username").innerText = "Guest";
}

document.getElementById("messageForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let birthdate = document.getElementById("birthdate").value;
    let gender = document.getElementById("gender").value;
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    let phonePattern = /^[0-9]+$/;

    if (name === "" || email === "" || birthdate === "" || gender === "" || phone === "" || message === "") {
        alert("All fields must be filled out!");
        return;
    }

    if (!email.match(emailPattern)) {
        alert("Invalid email format!");
        return;
    }

    if (!phone.match(phonePattern)) {
        alert("Phone number must be numeric!");
        return;
    }

    let resultDiv = document.getElementById("result");

    resultDiv.innerHTML = `
        <div>
            <h3>Submitted Data:</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Birth Date:</strong> ${birthdate}</p>
            <p><strong>Gender:</strong> ${gender}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Message:</strong> ${message}</p>
        </div>
    `;

    document.getElementById("messageForm").reset();
});