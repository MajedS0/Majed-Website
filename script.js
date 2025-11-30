function showMessage() {
    alert("Welcome! JavaScript is working 🎉");
}

function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {
        alert("Please fill all fields.");
        return false;
    }

    alert("Your message has been sent!");
    return true;
}
