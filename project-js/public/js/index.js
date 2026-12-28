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
let users = []
const signUp = () => {
  let name;
  let email;
  let age;
  let password;
  let confirmPassword;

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

    alert("invalid name try again.");
  }

  
  while (true) {
    email = prompt("Enter your email:");

    if (email === null) return;

    if (
      email.trim() === email &&
      !email.includes(" ") &&
      email.length >= 10 &&
      (email.match(/@/g) || []).length === 1 &&
      !users.some((user) => user.email === email.toLowerCase())
    ) {
      email = email.toLowerCase();
      break;
    }

    alert("invalid or already existing email!");
  }

  while (true) {
    age = prompt("Enter your age:");

    if (age === null) return;

    if (/^\d{1,2}$/.test(age)) {
      age = Number(age);
      break;
    }

    alert("age must contain 1 or 2 digits only!");
  }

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
    
        
  while (true) {
    confirmPassword = prompt("Confirm your password:");

    if (confirmPassword === null){
      return;
    } else if (confirmPassword === password) {
      break;
    } else {
      
      alert("Passwords do not match!");
    }

  }

  let newUser = new user(name, email, age, password, 0, []);

  users.push(newUser);
  console.log(users);


  alert("Registration successful!");
  
};

const login = () => {

    if (users.length === 0) {
        alert("No registered users. Please sign up first.");
        return;
    }

    let currentUser;

    
    while (!currentUser) {

        let  emailInput = prompt("Enter your email:");

        if (emailInput === null) return;

       let email = emailInput.trim().toLowerCase();

        currentUser = users.find(user => user.email === email);

        if (!currentUser) {
            alert("Email not found! Try again.");
        }
    }

    
    while (true) {

        let password = prompt("Enter your password:");

        if (password === null) return;

        if (password === currentUser.password) {
            break;
        }

        alert("Incorrect password! Try again.");
    }

    alert('Welcome' + currentUser.name);

    return currentUser;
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
        `);

    if (choice == "4" || choice == null) {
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
      case "Login":
        login();
        break;
      case "3":
    case "changePassword":
    case "change password":
    case "Change Password":
        changePassword();
        break;
      default:
        alert("Invalid choice!");
    }
  }
};

menu();


