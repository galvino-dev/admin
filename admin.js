const loginBtn =
    document.getElementById("loginBtn");



loginBtn.addEventListener("click", function () {

    const username =
        document.getElementById("username").value;

    const password =
        document.getElementById("password").value;



    if (
        username === "admin"
        &&
        password === "12345"
    ) {

        window.location.href =
            "dashboard.html";

    }

});