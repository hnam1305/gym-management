<template>
  <div class="staff-page">
    <div class="top-bar">
      <div class="left-section">
        <img src="@/assets/greenwich.png" alt="Logo" class="logo-img" />
      </div>

      <div class="menu desktop-menu">
        <router-link to="/member" class="item">Member List</router-link>
        <router-link to="plan" class="item">Existing Plan</router-link>
        <router-link to="/staff" class="item router-link-active">Staff</router-link>
      </div>

      <div class="user-info">
        <span class="staff-name">{{ staffName || "Staff" }}</span>
        <div class="user-dropdown" @click="toggleDropdown">
          <i class="user circle icon"></i>
        </div>

        <div v-if="showDropdown" class="dropdown-menu">
          <a class="item" @click="logout">Logout</a>
        </div>
      </div>
    </div>

    <div class="content">
      <button class="ui primary button add-btn" @click="showAddmodal = true">
        <i class="plus icon"></i>
        Add new user
      </button>

      <div v-if="showAddmodal" class="modal-overlay">
        <div class="ui standard modal visible active add-modal">
          <div class="header">Add new user</div>

          <div class="content ui form">
            <div class="field">
              <label>Role</label>
              <select v-model="role">
                <option disabled value="">Choose a role</option>
                <option value="pt">PT</option>
                <option value="staff">Staff</option>
                <option value="admin">Admin</option>
                <option value="sale">Sale</option>
              </select>
            </div>

            <div class="field">
              <label>Full Name</label>
              <input type="text" v-model="full_name" />
            </div>

            <div class="field">
              <label>Phone</label>
              <input type="text" v-model="phone" />
            </div>

            <div class="field">
              <label>Email</label>
              <input type="email" v-model="email" />
            </div>

            <div class="field">
              <label>Username</label>
              <input type="text" v-model="username" />
            </div>

            <div class="field">
              <label>Password</label>
              <input type="password" v-model="password" />
            </div>

            <div class="field">
              <label>Status</label>
              <input type="text" v-model="status" />
            </div>

            <div class="actions modal-actions">
              <button class="ui button" @click="showAddmodal = false">Cancel</button>
              <button class="ui green button" @click="addnewUser">Confirm</button>
            </div>
          </div>
        </div>
      </div>

      <div class="table-container">
        <table class="ui celled table staff-table">
          <thead>
            <tr>
              <th>No</th>
              <th>Full Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Username</th>
              <th>Password</th>
              <th>Role</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="(S, i) in Staff" :key="i">
              <td>{{ i + 1 }}</td>
              <td>{{ S.full_name }}</td>
              <td>{{ S.phone }}</td>
              <td>{{ S.email }}</td>
              <td>{{ S.username }}</td>
              <td>{{ S.password }}</td>
              <td>{{ S.role }}</td>
              <td>{{ S.status }}</td>
              <td>
                <button class="ui primary button" @click="editUser(S._id)">Edit</button>

                <button
                  v-if="S._id !== currentUserID"
                  class="ui red button"
                  @click="deleteUser(S._id)"
                >
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-if="selectedUser" class="modal-overlay">
        <div class="ui standard modal visible active edit-modal">
          <div class="header">Edit user</div>
          <div class="content ui form">
            <div class="field">
              <label>Full name:</label>
              <input type="text" v-model="selectedUser.full_name" />
            </div>

            <div class="field">
              <label>Phone</label>
              <input type="text" v-model="selectedUser.phone" />
            </div>

            <div class="field">
              <label>Email</label>
              <input type="email" v-model="selectedUser.email" />
            </div>

            <div class="field">
              <label>Username</label>
              <input type="text" v-model="selectedUser.username" />
            </div>

            <div class="field">
              <label>Password</label>
              <input type="password" v-model="selectedUser.password" />
            </div>

            <div class="field">
              <label>Status</label>
              <input type="text" v-model="selectedUser.status" />
            </div>

            <div class="actions modal-actions">
              <button class="ui button" @click="selectedUser = null">Cancel</button>
              <button class="ui green button" @click="updateUser">Confirm</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { planptAPI } from "@/helpers/planptHelper";
import { staffAPI } from "@/helpers/staffHelper";
import { del } from "vue";

export default {
  name: "Staff",
  data() {
    return {
      Staff: [],
      showDropdown: false,
      staffName: "",
      role: "",
      username: "",
      password: "",
      full_name: "",
      email: "",
      phone: "",
      status: "",
      showAddmodal: false,
      selectedUser: null,
    };
  },

  async mounted() {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) this.staffName = user.full_name;

    this.Staff = await staffAPI.viewAllStaff();
  },

  methods: {
    toggleDropdown() {
      this.showDropdown = !this.showDropdown;
    },
    goToProfile() {
      this.$router.push("/profile");
    },
    logout() {
      localStorage.removeItem("user");
      this.$router.push("login");
    },

    async addnewUser() {
      if (
        !this.role ||
        !this.full_name ||
        !this.status ||
        !this.username ||
        !this.password ||
        !this.email ||
        !this.phone
      ) {
        alert("Please fill in all fields");
        return;
      }

      const payload = {
        username: this.username,
        password: this.password,
        role: this.role,
        full_name: this.full_name,
        email: this.email,
        phone: this.phone,
        status: this.status,
      };

      try {
        await staffAPI.createNewStaff(payload);
        alert("Added successfully");

        this.showAddmodal = false;
        this.username = "";
        this.password = "";
        this.role = "";
        this.full_name = "";
        this.phone = "";
        this.email = "";
        this.status = "";

        this.Staff = await staffAPI.viewAllStaff();
      } catch {
        alert("Failed to add");
      }
    },
    async editUser(id) {
      try {
        const res = await staffAPI.viewStaffBy_id(id);
        this.selectedUser = JSON.parse(JSON.stringify(res));
      } catch (err) {
        console.log("loi:", err);
      }
    },
    async updateUser() {
      if (!this.selectedUser) {
        return;
      }
      const payload = {
        username: this.selectedUser.username,
        password: this.selectedUser.password,
        role: this.selectedUser.role,
        full_name: this.selectedUser.full_name,
        email: this.selectedUser.email,
        phone: this.selectedUser.phone,
        status: this.selectedUser.status,
      };
      try {
        await staffAPI.updateStaffBy_id(this.selectedUser._id, payload);
        alert("update successfully");
        this.selectedUser = null;
        this.Staff = await staffAPI.viewAllStaff();
      } catch (err) {
        console.log("loi:", err);
      }
    },
    async deleteUser(id) {
      const user = JSON.parse(localStorage.getItem("user"));
      let currenUserId;
      if (user) {
        currenUserId = user._id;
      } else {
        currenUserId = null;
      }
      if (id === currenUserId) {
        alert("you cannot delete yourself");
        return;
      }

      if (!confirm("Are you sure")) {
        return;
      }
      try {
        await staffAPI.deleteStaffBy_id(id);
        await planptAPI.reassignPlans(id);
        alert("User deleted and planpt updated successfully");
        this.Staff = await staffAPI.viewAllStaff();
      } catch (err) {
        console.log("loi:", err);
      }
    },
  },
};
</script>

<style scoped>
.staff-page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: #f5f5f5;
  font-family: "Inter", sans-serif;
}

.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #1b1c1d;
  color: #fff;
  padding: 12px 22px;
}

.left-section img {
  height: 40px;
}

.menu .item {
  color: #fff;
  font-weight: 600;
  margin: 0 15px;
  text-decoration: none;
}

.menu .item.router-link-active {
  color: #21ba45;
}

.user-info {
  display: flex;
  align-items: center;
  position: relative;
}

.staff-name {
  margin-right: 10px;
}

.dropdown-menu {
  position: absolute;
  top: 35px;
  right: 0;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.15);
}

.dropdown-menu .item {
  padding: 12px 20px;
  cursor: pointer;
}

.dropdown-menu .item:hover {
  background: #f3f3f3;
}

.content {
  width: 95%;
  max-width: 1200px;
  margin: 30px auto;
}

.add-btn {
  background: #2185d0 !important;
  padding: 12px 20px !important;
  font-weight: 600 !important;
  border-radius: 8px !important;
  margin-bottom: 20px;
}

.table-container {
  max-height: 70vh;
  overflow-y: auto;
  background: white;
  border-radius: 10px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
  padding: 10px;
}

.staff-table {
  width: 100%;
  border-collapse: collapse;
}

.staff-table thead tr {
  background: #f0f0f0 !important;
  font-weight: 700;
}

.staff-table tbody tr:hover {
  background: #fafafa !important;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
}

.add-modal {
  width: 450px !important;
  border-radius: 12px !important;
  padding: 20px !important;
}

.add-modal .header {
  font-size: 1.3rem !important;
  font-weight: 700 !important;
  margin-bottom: 10px;
}

.modal-actions {
  text-align: right;
  margin-top: 20px;
}

.ui.form input,
.ui.form select {
  border-radius: 6px !important;
  padding: 8px !important;
}
</style>
