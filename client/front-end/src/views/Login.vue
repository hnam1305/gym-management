<template>
  <div class="login-container">
    <div class="login-left"></div>

    <div class="login-right">
      <div class="login-box">
        <div class="login-header">
          <img src="@/assets/greenwich.png" alt="Logo" class="login-logo" />
          <h1>Run Your Gym <br />Like a Pro</h1>
        </div>

        <form class="ui form" @submit.prevent="handleLogin">
          <h4 class="ui dividing header">Sign in to your account</h4>
          <div v-if="generalError" class="ui negative message">
          {{ generalError }}
          </div>

          <div class="field">
            <input type="text" placeholder="Username" v-model="username" :class="{ error: errors.username }"/>
            <small v-if="errors.usernameError" class="error-text">{{ errors.usernameError }}</small>
          </div>

          <div class="field">
            <input type="password" placeholder="Password" v-model="password" :class="{ error: errors.password }"
            />
            <small v-if="errors.passwordError" class="error-text">{{ errors.passwordError}}</small>
          </div>

          
          <a href="#" class="forgot-link">Forgot your password?</a>
          

          <button class="ui fluid greenwich button" type="submit">Log in</button>
        </form>
      </div>
    </div>
    <div>
    </div>
  </div>
</template>

<script>
import { loginAPI } from "../helpers/loginHelper";
export default {
  name: "Login",
  data() {
    return {
      username: "",
      password: "",
      errors: {},
      generalError: ""
    };
  },
  methods: {
    async handleLogin() {
      this.errors = {
        usernameError: "",
        passwordError: ""
      };
      if (!this.username) this.errors.usernameError = "Please enter username.";
      if (!this.password) this.errors.passwordError = "Please enter password.";
      if (this.errors.usernameError || this.errors.passwordError) return;


      const payload = {
        username: this.username,
        password: this.password,
      };

      const res = await loginAPI.login(payload);
      

      if (res.success) {
        localStorage.setItem("user", JSON.stringify(res.user));
        this.flash('Login successful!', 'success');

        const role = res.user.role;
        if (role === "admin") this.$router.push("/member");
        else if (role === "staff") this.$router.push("/member");
        else if (role === "pt") this.$router.push("/member");
        else if (role === "sale") this.$router.push("/member"); 
      } else {
          console.log("SET ERROR", res.message);

          this.generalError = "Wrong username or password"
          this.errors = {
            usernameError: "",
            passwordError: ""
          };  
}
      
      
    },
  },
};

</script>

<style scoped>
.login-container {
  display: flex;
  height: 100vh;
  font-family: "Segoe UI", Arial, sans-serif;
}

.login-left {
  flex: 1;
  background-image: url("@/assets/cover.png");
  background-size: cover;
  background-position: center;
  border-top-right-radius: 40px;
  border-bottom-right-radius: 40px;
  border-top-left-radius: 40px;
  border-bottom-left-radius: 40px;
  margin: 30px;
  box-shadow: 0 0 25px rgba(0, 0, 0, 0.2);
}

.login-right {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.login-box {
  width: 80%;
  max-width: 420px;
}

.login-header {
  text-align: center;
  margin-bottom: 40px;
  position: relative;
}

.login-logo {
  width: 100px;
  position: absolute;
  top: -110px;
  right: 0;
  left: 0;
  margin: auto;
}

.login-header h1 {
  font-size: 1.8em;
  font-weight: bold;
  color: #000;
  margin-top: 100px;
}

.ui.form {
  background: #fff;
  padding: 30px 35px;
  border-radius: 15px;
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.1);
}

.ui.form .field {
  margin-bottom: 20px;
}

.ui.form input {
  width: 100%;
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 5px;
}

.ui.form input.error {
    border-color: #ff4d4f;
}

.error-text {
  color: #ff4d4f;
  font-size: 0.9em;
  margin-top: 4px;
  display: block;
}



.forgot-link {
  font-size: 0.9em;
  text-decoration: underline;
  color: #000;
}

.ui.greenwich.button {
  background-color: #254b93ff !important;
  color: #fff !important;
  font-weight: bold;
  padding: 12px;
  border-radius: 6px;
  transition: 0.3s ease;
}

.ui.greenwich.button:hover {
  background-color: #17203dff !important;
}
</style>
