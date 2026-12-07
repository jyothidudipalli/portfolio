
// Show Registration Page
function showRegister() {

    document.getElementById("loginPage").style.display = "none";

    document.getElementById("registerPage").style.display = "block";

    document.getElementById("welcomePage").style.display = "none";
}


// Show Login Page
function showLogin() {

    document.getElementById("loginPage").style.display = "block";

    document.getElementById("registerPage").style.display = "none";

    document.getElementById("welcomePage").style.display = "none";
}


// Registration Function
function registerUser(event) {

    event.preventDefault();

    // Get registration details
    let name = document.getElementById("name").value;

    let username = document.getElementById("username").value;

    let number = document.getElementById("number").value;

    let email = document.getElementById("email").value;

    let password = document.getElementById("password").value;


    // Check if username already exists
    let existingUser =
        localStorage.getItem("user_" + username);


    if (existingUser) {

        document.getElementById("registerMessage").innerHTML =
            "Username already exists!";

        document.getElementById("registerMessage").className =
            "error";

        return;
    }


    // Create user object
    let user = {

        name: name,

        username: username,

        number: number,

        email: email,

        password: password
    };


    // Store user details
    localStorage.setItem(
        "user_" + username,
        JSON.stringify(user)
    );


    // Registration successful message
    document.getElementById("registerMessage").innerHTML =
        "Registration successful! Please login.";

    document.getElementById("registerMessage").className =
        "success";


    // Clear form
    document.querySelector("#registerPage form").reset();
}


// Login Function
function loginUser(event) {

    event.preventDefault();

    // Get login details
    let username =
        document.getElementById("loginUsername").value;

    let password =
        document.getElementById("loginPassword").value;


    // Find registered user
    let storedUser =
        localStorage.getItem("user_" + username);


    // Check registration
    if (!storedUser) {

        document.getElementById("loginMessage").innerHTML =
            "User not registered. Please register first.";

        document.getElementById("loginMessage").className =
            "error";

        return;
    }


    // Convert stored data to object
    let user = JSON.parse(storedUser);


    // Check username and password
    if (user.username === username &&
        user.password === password) {

        // Hide login page
        document.getElementById("loginPage").style.display =
            "none";

        // Hide registration page
        document.getElementById("registerPage").style.display =
            "none";

        // Show welcome page
        document.getElementById("welcomePage").style.display =
            "block";


        // Display user's name
        document.getElementById("welcomeMessage").innerHTML =
            "Hello, " + user.name + "!";

    } else {

        document.getElementById("loginMessage").innerHTML =
            "Invalid username or password.";

        document.getElementById("loginMessage").className =
            "error";
    }
}


// Logout Function
function logoutUser() {

    // Hide welcome page
    document.getElementById("welcomePage").style.display =
        "none";

    // Show login page
    document.getElementById("loginPage").style.display =
        "block";


    // Clear login fields
    document.getElementById("loginUsername").value = "";

    document.getElementById("loginPassword").value = "";

}


// Initially show Login Page
showLogin();
