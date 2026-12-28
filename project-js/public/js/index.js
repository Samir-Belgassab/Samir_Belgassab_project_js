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
      
        if (choice == '4' || choice == ' ') {
          break;
        }
    
    
        switch (choice) {

            case "1" || 'sign Up' || 'signup':
                signUp();
                break;

            case "2":
                // login();
                break;

            case "3":
                // changePassword();
                break;

            default:
                alert("Invalid choice!");
        }
    }
};
 menu()









