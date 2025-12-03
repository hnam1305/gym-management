<template>
  <div class="app-container">
    <div v-if="$route.name === 'login'">
      <router-view />
    </div>

    <div v-else-if="$route.name === 'plan'">
      <router-view />
    </div>

    <div v-else-if="$route.name === 'staff'">
      <router-view />
    </div>

    <div v-else-if="$route.name === 'addplanpt'">
      <router-view />
    </div>

    <div v-else>
      <div class="top-bar">
        <div class="left-section">
          <img src="@/assets/greenwich.png" alt="Logo" class="logo-img" />
        </div>

        <div class="menu desktop-menu">
          <router-link to="member" class="item">Member List</router-link>

          <router-link to="plan" class="item">Existing Plan</router-link>

          <router-link to="staff" class="item">Staff</router-link>
        </div>

        <div class="user-info">
          <span class="staff-name">{{ staffName || "Staff" }}</span>

          <div class="user-dropdown" @click="toggleDropdown">
            <i class="user circle icon"></i>

            <div v-if="showDropdown" class="dropdown-menu">
              <a class="item" @click="logout">Logout</a>
            </div>
          </div>
        </div>
      </div>

      <div class="main-content">
        <div class="sidebar" :class="{ hidden: !sidebarVisible }">
          <div class="ui input fluid search-box">
            <input
              type="text"
              placeholder="Search member..."
              v-model="searchText"
              @keyup.enter="handleSearch"
            />
          </div>
        </div>
        <div class="content-area">
          <router-view :searchText="searchText" />
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: "App",
  data() {
    return {
      searchText: "",
      showDropdown: false,
      staffName: "",
      sidebarVisible: true,
    };
  },
  mounted() {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      this.staffName = user.full_name;
    }
  },
  methods: {
    handleSearch() {},
    toggleDropdown() {
      this.showDropdown = !this.showDropdown;
    },
    goToProfile() {
      this.$router.push("/profile");
    },
    logout() {
      localStorage.removeItem("user");
      this.$router.push("/login");
    },
    toggleSidebar() {
      this.sidebarVisible = !this.sidebarVisible;
    },
  },
};
</script>
<style scoped>
.app-container {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f9f9f9;
  overflow: hidden;
}
.top-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 60px;
  background: #1b1c1d;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 20px;
  color: #fff;
  z-index: 300;
}
.logo-img {
  height: 40px;
}
.menu {
  display: flex;
  align-items: center;
  gap: 30px;
}
.menu .item {
  color: #fff !important;
  font-weight: 600;
  font-size: 16px;
  padding: 6px 12px;
  transition: 0.2s ease;
}
.menu .item:hover {
  color: #21ba45 !important;
}
.menu .item.router-link-active {
  color: #21ba45 !important;
}
.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
}
.user-dropdown {
  cursor: pointer;
  display: flex;
  align-items: center;
  padding: 5px;
  border-radius: 6px;
}
.user-dropdown:hover {
  background: rgba(255, 255, 255, 0.15);
}
.user-dropdown i {
  font-size: 1.4em;
  color: white;
}
.dropdown-menu {
  background: white;
  color: black;
  position: absolute;
  top: 40px;
  right: 0;
  width: 120px;
  border-radius: 5px;
  padding: 5px 0;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  z-index: 999;
}
.dropdown-menu .item {
  padding: 10px 15px;
  cursor: pointer;
}
.dropdown-menu .item:hover {
  background: #eee;
}
.main-content {
  margin-top: 60px;
  display: flex;
  height: calc(100vh - 60px);
  overflow: hidden;
}
.sidebar {
  width: 180px;
  padding: 20px;
  background: #f1f1f1;
  border-right: 1px solid #ddd;
  position: fixed;
  left: 0;
  top: 60px;
  height: calc(100vh - 60px);
  overflow-y: auto;
  box-shadow: 2px 0 5px rgba(0, 0, 0, 0.05);
  z-index: 200;
}
.filter-section {
  margin-top: 25px;
}
.button-group {
  display: grid;
  gap: 10px;
}
.button-group .ui.button {
  background: #1b1c1d;
  color: white;
  padding: 10px;
  border-radius: 8px;
  transition: 0.2s;
}
.button-group .ui.button.active {
  background: #21ba45;
  color: white;
}
.content-area {
  flex: 1;
  margin-left: 180px;
  padding: 20px;
  height: 100%;
  overflow-y: auto;
}
</style>
