<template>
  <div class="plan-page">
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
        </div>
        <div v-if="showDropdown" class="dropdown-menu">
          <a class="item" @click="logout">Logout</a>
        </div>
      </div>
    </div>

    <div class="ui four stackable cards plan-container">
      <div v-for="plan in plans" :key="plan._id" class="ui raised card plan-box">
        <div class="content">
          <h2 class="ui heading center aligned">{{ plan.name }}</h2>
          <div class="ui divider"></div>

          <div class="ui list">
            <div class="item">
              <strong>Price: </strong>
              <span class="price">{{ plan.price }}VND </span>
              <div class="item"><strong>Description: </strong>{{ plan.description }}</div>
            </div>
          </div>
          <div class="ui divider"></div>

          <div class="suitable">
            <strong>Suitable for: </strong>
            <ul class="ui list">
              <li v-for="(item, i) in getSuitableFor(plan.name)" :key="i">{{ item }}</li>
            </ul>
          </div>

          <div class="ui divider"></div>

          <div class="services">
            <ul class="ui list">
              <strong>Services: </strong>
              <li v-for="(service, j) in getServices(plan.name)" :key="j">
                {{ service }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div class="add-btn-wrapper">
      <button class="ui primary button add-plan-btn" @click="showModal = true">
        <i class="plus icon"></i>Add new plan
      </button>
    </div>

    <div v-if="showModal" class="ui dimmer modals visible active">
      <div class="ui standard modal visible active">
        <div class="header">Create new plan</div>
        <div class="content ui form">
          <div class="field">
            <label>Plan name</label>
            <input type="text" v-model="name" />
          </div>

          <div class="field">
            <label>Price</label>
            <input type="text" v-model="price" />
          </div>

          <div class="field">
            <label>Duration</label>
            <input type="number" min="0" max="100" step="1" v-model="duration" />
          </div>

          <div class="field">
            <label>Description</label>
            <input type="text" v-model="description" />
          </div>
        </div>

        <div class="actions modal-actions">
          <button class="ui button" @click="showModal = false">Cancel</button>
          <button class="ui green button" @click="addNewPlan">Confirm</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { planAPI } from "@/helpers/planHelper";

export default {
  name: "plan",
  data() {
    return {
      staffName: "",
      showDropdown: false,
      plans: [],
      name: "",
      price: "",
      duration: "",
      description: "",
      showModal: false,
    };
  },
  async mounted() {
    this.plans = await planAPI.viewAllPlan();
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      this.staffName = user.full_name;
    }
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
    getSuitableFor(planName) {
      switch (planName) {
        case "3M":
          return ["New", "Student", "Who want to try training"];
        case "6M":
          return ["Student", "Regular Member", "Experience"];
        case "12M":
          return ["Long-term Member", "Experience", "Enthusiast"];
        case "24M":
          return ["Professional", "Experience", "Long-term fitness goals"];
        default:
          return [];
      }
    },
    getServices(planName) {
      switch (planName) {
        case "3M":
          return [
            "Use all classes (Gym, Yoga, GroupX)",
            "Free parking place",
            "Free steam room",
            "Free locker",
          ];
        case "6M":
          return [
            "Use all classes (Gym, Yoga, GroupX)",
            "Free parking place",
            "Free steam room",
            "Free locker",
            "1 Free PT session",
          ];
        case "12M":
          return [
            "Use all classes (Gym, Yoga, GroupX)",
            "Free parking place",
            "Free steam room",
            "Free locker",
            "3 Free PT sessions",
            "Free water in the first year",
          ];
        case "24M":
          return [
            "Use all classes (Gym, Yoga, GroupX)",
            "Free parking place",
            "Free steam room",
            "Free locker",
            "6 Free PT sessions",
            "Free water till the end of contract",
          ];
        default:
          return [];
      }
    },
    async addNewPlan() {
      if (!this.name || !this.price || !this.duration || !this.description) {
        alert("Please fill in all the fields");
        return;
      }
      const payload = {
        name: this.name,
        price: this.price,
        duration: this.duration,
        description: this.description,
      };
      try {
        await planAPI.createNewPlan(payload);
        alert("Plan added succesfully");
        this.showModal = false;
        this.name = "";
        this.price = "";
        this.duration = "";
        this.description = "";
        const plans = await planAPI.viewAllPlan();
        this.plans = plans;
      } catch (err) {
        console.log("fail to add ");
      }
    },
  },
};
</script>
<style scoped>
.app-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  font-family: "Segoe UI", Arial, sans-serif;
  background-color: #f9f9f9;
}

.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #1b1c1d;
  color: #fff;
  padding: 10px 20px;
}

.left-section {
  display: flex;
  align-items: center;
}

.logo-img {
  height: 40px;
  margin-left: 10px;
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

.user-dropdown {
  position: relative;
  cursor: pointer;
}

.dropdown-menu {
  position: absolute;
  top: 35px;
  right: 0;
  background: white;
  border-radius: 5px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  z-index: 9999;
  width: 120px;
}

.dropdown-menu .item {
  display: block;
  padding: 10px 20px;
  color: black;
  text-decoration: none;
  cursor: pointer;
}

.dropdown-menu .item:hover {
  background: #f0f0f0;
}

.plan-container {
  margin: 40px auto !important;
  justify-content: center;
}

.plan-box {
  width: 280px !important;
  border-radius: 15px !important;
  transition: 0.3s ease;
  background: #fff !important;
  font-family: "Segoe UI", Arial, sans-serif;
}

.plan-box:hover {
  transform: translateY(-5px);
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.15) !important;
}

.plan-box h2.ui.header {
  font-size: 1.8em;
  font-weight: bold;
  color: #1b1c1d;
  text-transform: uppercase;
}

.price {
  color: #21ba45;
  font-weight: bold;
}

.ui.divider {
  margin: 12px 0 !important;
}

.add-btn-wrapper {
  display: flex;
  justify-content: center;
  margin: 30px 0;
}

.add-plan-btn {
  font-size: 16px !important;
  font-weight: 600 !important;
  padding: 12px 25px !important;
  border-radius: 8px !important;
  background: #21ba45 !important;
  color: #fff !important;
  display: flex !important;
  align-items: center !important;
  gap: 8px;
  transition: 0.25s ease;
}

.add-plan-btn:hover {
  background: #1e9d3c !important;
  transform: translateY(-2px);
}

.ui.modal.visible.active {
  width: 500px !important;
  border-radius: 12px !important;
  padding-bottom: 20px;
}

.ui.modal .header {
  font-size: 20px !important;
  font-weight: 700 !important;
  padding: 15px 20px !important;
  background: #1b1c1d !important;
  color: #fff !important;
  border-radius: 12px 12px 0 0 !important;
}

.ui.modal .content {
  padding: 20px !important;
}

.ui.modal input {
  border-radius: 8px !important;
  padding: 10px !important;
  border: 1px solid #ccc !important;
  transition: 0.3s;
}

.ui.modal input:focus {
  border-color: #21ba45 !important;
  box-shadow: 0 0 0 2px rgba(33, 186, 69, 0.25) !important;
}

.modal-actions {
  display: flex !important;
  justify-content: flex-end !important;
  gap: 15px;
  padding: 15px 20px !important;
  border-top: 1px solid #ddd;
}

.modal-actions .ui.button {
  padding: 10px 18px !important;
  font-weight: 600 !important;
  border-radius: 8px !important;
}

.modal-actions .ui.green.button {
  background: #21ba45 !important;
  color: #fff !important;
}

.plan-page {
  height: calc(100vh - 60px);
  overflow-y: auto;
  padding: 20px 0 120px;
  box-sizing: border-box;
}
</style>
