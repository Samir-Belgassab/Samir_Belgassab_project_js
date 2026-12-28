// USER CLASS
class user {
    constructor(name, email, password, age, balance) {
        this.name = name;
        this.email = email;
        this.age = age;
        this.password = password;
        this.balance = balance;
        this.history = [];
    }
}

let users = [];


// SIGN UP
const signUp = () => {

    let name;
    let email;
    let age;
    let password;
    let confirmPassword;

    // Name validation
    while (true) {

        name = prompt("Enter your full name:");

        if (name === null) return;

        if (
            name.trim() === name &&
            /^[A-Z][a-z]*(?: [A-Z][a-z]*)*$/.test(name) &&
            name.replaceAll(" ", "").length >= 5
        ) {
            break;
        }

        alert("Invalid name! Try again.");
    }


    // Email validation
    while (true) {

        email = prompt("Enter your email:");

        if (email === null) return;

        if (
            email.trim() === email &&
            !email.includes(" ") &&
            email.length >= 10 &&
            (email.match(/@/g) || []).length === 1 &&
            !users.some(user => user.email === email.toLowerCase())
        ) {
            email = email.toLowerCase();
            break;
        }

        alert("Invalid or already existing email!");
    }


    // Age validation
    while (true) {

        age = prompt("Enter your age:");

        if (age === null) return;

        if (/^\d{1,2}$/.test(age)) {
            age = Number(age);
            break;
        }

        alert("Age must contain 1 or 2 digits only!");
    }


    // Password validation
    while (true) {

        password = prompt("Enter your password:");

        if (password === null) return;

        if (
            password.trim() !== password ||
            password.includes(" ") ||
            password.length < 7 ||
            !/[@#\-+*/]/.test(password)
        ) {
            alert("Invalid password! Try again.");
            continue;
        }

        alert("Password valid!");
        break;
    }


    // Confirm password
    while (true) {

        confirmPassword = prompt("Confirm your password:");

        if (confirmPassword === null) {
            return;
        }

        if (confirmPassword === password) {
            break;
        }

        alert("Passwords do not match!");
    }


    // Create new user
    let newUser = new user(name, email, password, age, 0);

    users.push(newUser);

    console.log(users);

    alert("Registration successful!");
};


// LOGIN
const login = () => {

    if (users.length === 0) {
        alert("No registered users. Please sign up first.");
        return;
    }

    let currentUser;


    // Check email
    while (!currentUser) {

        let emailInput = prompt("Enter your email:");

        if (emailInput === null) return;

        let email = emailInput.trim().toLowerCase();

        currentUser = users.find(user => user.email === email);

        if (!currentUser) {
            alert("Email not found! Try again.");
        }
    }


    // Check password
    while (true) {

        let password = prompt("Enter your password:");

        if (password === null) return;

        if (password === currentUser.password) {
            break;
        }

        alert("Incorrect password! Try again.");
    }

    alert("Welcome " + currentUser.name);

    return currentUser;
};


// BANK MENU
const bankMenu = (currentUser) => {

    while (true) {

        const choice = prompt(`
        Welcome ${currentUser.name}

        1. Check Balance
        2. Withdraw
        3. Deposit
        4. Loan
        5. Invest
        6. Transaction History
        7. Logout

        Choose an option:
        `);


        if (choice === null || choice === "7") {
            alert("Logged out successfully!");
            break;
        }


        switch (choice) {

            case "1":
                alert("Your balance: " + currentUser.balance + " DH");
                break;

            case "2":
                // withdraw(currentUser);
                break;

            case "3":
                // deposit(currentUser);
                break;

            case "4":
                // loan(currentUser);
                break;

            case "5":
                // invest(currentUser);
                break;

            case "6":
                // showHistory(currentUser);
                break;

            default:
                alert("Invalid choice!");
        }
    }
};



const menu = () => {

    let choice;

    while (true) {

        choice = prompt(`
        Welcome to Bank

        1. Sign Up
        2. Login
        3. Change Password
        4. Exit

        Choose an option:
        `);


        if (choice === "4" || choice === null) {
            alert("Goodbye!");
            break;
        }


        switch (choice) {

            
            case "1":
            case "signUp":
            case "sign Up":
            case "signup":
                signUp();
                break;


            
            case "2":
            case "login":
            case "Login": {

                const loggedInUser = login();

                if (loggedInUser) {
                    bankMenu(loggedInUser);
                }

                break;
            }


            // CHANGE PASSWORD
            case "3":
            case "changePassword":
            case "change password":
            case "Change Password":
                alert("Change Password is not available yet!");
                break;


            default:
                alert("Invalid choice!");
        }
    }
};



menu();

