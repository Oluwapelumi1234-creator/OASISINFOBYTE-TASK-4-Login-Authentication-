// Hashing function using Web Crypto API
    async function hashPassword(password) {
      const encoder = new TextEncoder();
      const data = encoder.encode(password);
      const hashBuffer = await crypto.subtle.digest("SHA-256", data);
      return Array.from(new Uint8Array(hashBuffer))
        .map(b => b.toString(16).padStart(2, "0"))
        .join("");
    }

    // Show login form
    function showLogin() {
      document.getElementById("auth-container").innerHTML = `
      <h2>Login</h2>
      <input type="text" id="username" placeholder="Enter Username">
      <input type="password" id="password" placeholder="Enter Password">
      <button onclick="login()">Login</button>
      <a href="#" onclick="showRegister()">Don't have an account? Register</a>
    `;
    }

    // Show register form
    function showRegister() {
      document.getElementById("auth-container").innerHTML = `
      <h2>Register</h2>
      <input type="text" id="username" placeholder="Enter Username">
      <input type="password" id="password" placeholder="Enter Password">
      <button onclick="register()">Register</button>
      <a href="#" onclick="showLogin()">Already have an account? Login</a>
    `;
    }

    // Register user with hashed password
    async function register() {
      let username = document.getElementById("username").value;
      let password = document.getElementById("password").value;

      if (username === "" || password === "") {
        alert("Please fill all fields!");
        return;
      }

      let hashedPass = await hashPassword(password);

      // Save securely (username + hashed password)
      localStorage.setItem("username", username);
      localStorage.setItem("password", hashedPass);

      alert("✅ Registration successful! Please login.");
      showLogin();
    }

    // Login user with hash verification
    async function login() {
      let username = document.getElementById("username").value;
      let password = document.getElementById("password").value;

      let savedUser = localStorage.getItem("username");
      let savedPass = localStorage.getItem("password");
      let hashedPass = await hashPassword(password);

      if (username === savedUser && hashedPass === savedPass) {
        sessionStorage.setItem("isLoggedIn", "true"); // create session
        sessionStorage.setItem("username", username);

        loadSecuredPage();
      } else {
        alert("❌ Invalid username or password!");
      }
    }

    // Load secured page
    function loadSecuredPage() {
      if (sessionStorage.getItem("isLoggedIn") === "true") {
        let user = sessionStorage.getItem("username");
        document.body.innerHTML = `
        <div class="container">
          <h2>Welcome, ${user} 🎉</h2>
          <p>You are now on the <b>secured page</b>.</p>
          <button onclick="logout()">Logout</button>
        </div>
      `;
      } else {
        alert("You must login first!");
        showLogin();
      }
    }

    // Logout user (destroy session)
    function logout() {
      sessionStorage.clear();
      location.reload();
    }

    // If already logged in, go to secured page directly
    window.onload = () => {
      if (sessionStorage.getItem("isLoggedIn") === "true") {
        loadSecuredPage();
      }
    };