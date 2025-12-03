<template>
  <div class="planpt-page">
    <div class="top-bar">
      <div class="left-section">
        <img src="@/assets/greenwich.png" alt="Logo" class="logo-img" />
      </div>

      <div class="menu desktop-menu">
        <router-link to="/member" class="item">Member List</router-link>
        <router-link to="/plan" class="item">Existing Plan</router-link>
        <router-link to="/staff" class="item">Staff</router-link>
      </div>

      <div class="user-info">
        <span class="staff-name">{{ staffName || "Staff" }}</span>

        <i class="user circle icon clickable-icon" @click="toggleDropdown"></i>
        <div v-if="showDropdown" class="dropdown-menu">
          <a class="item" @click="logout">Logout</a>
        </div>
      </div>
    </div>

    <div class="main-content">
      <p>All Plan PT for member:</p>

      <span v-if="currentMember" class="current-member-name">
        {{ currentMember.name }}
      </span>

      <span v-else class="current-member-name">
        {{ idMember }}
      </span>

      <button class="ui primary button add-plan-btn" @click="showAddmodal = true">
        <i class="plus icon"></i>
        Add new plan pt for this member?
      </button>

      <div v-if="showAddmodal" class="ui dimmer modals visible active modal-center">
        <div class="ui standard modal visible active">
          <div class="header">Create new plan PT</div>

          <div class="content ui form">
            <div v-if="successMessage" class="ui success message">
              <i class="close icon" @click="successMessage = ''"></i>
              <div class="header">Success</div>
              <p>{{ successMessage }}</p>
            </div>
            <div v-if="errorMessage" class="ui negative message">
              <i class="close icon" @click="errorMessage = ''"></i>
              <div class="header">Error</div>
              <p>{{ errorMessage }}</p>
            </div>

            <div class="field">
              <label>Select trainers</label>
              <select v-model="trainer_id">
                <option disabled value="">Choose a trainer</option>
                <option
                  v-for="trainer in trainers"
                  :key="trainer._id"
                  :value="trainer._id"
                >
                  {{ trainer.full_name }}
                </option>
              </select>
            </div>

            <div class="two fields">
              <div class="field">
                <label>Start Date</label>
                <input type="date" v-model="start_time" />
              </div>
              <div class="field">
                <label>End Date</label>
                <input type="date" v-model="end_time" />
              </div>
            </div>

            <div class="field">
              <label>Notes</label>
              <textarea v-model="notes" rows="2"></textarea>
            </div>

            <div class="field">
              <label>Status</label>
              <textarea v-model="status" rows="2"></textarea>
            </div>
          </div>

          <div class="actions modal-actions">
            <button class="ui button" @click="closeModal">Cancel</button>
            <button class="ui green button" @click="addnewPlanPT">Confirm Booking</button>
          </div>
        </div>
      </div>

      <div v-if="!idMember" class="error-state">
        <i class="exclamation triangle icon"></i>
        <p>Cannot find member id</p>
      </div>

      <div v-else-if="plan_pt === null" class="loading-state">
        <div class="ui active centered inline loader"></div>
        <p>Loading plans...</p>
      </div>

      <div v-else-if="plan_pt && plan_pt.length > 0" class="plan-list-container">
        <div class="plan-detail">
          <div v-for="plan in plan_pt" :key="plan._id" class="plan-item">
            <div class="plan-header">
              <span class="plan-status">Status: {{ plan.status }}</span>
            </div>

            <strong
              >Trainer:
              <span v-if="plan.trainer_id">
                {{ plan.trainer_id.full_name }}
              </span>
              <span v-else style="color: red"> (Trainer deleted) </span>
            </strong>
            <br />
            <strong>Start date: {{ plan.start_time }}</strong
            ><br />
            <strong>End date: {{ plan.end_time }}</strong>
          </div>
        </div>
      </div>

      <div v-else-if="plan_pt && plan_pt.length === 0" class="empty-state">
        <i class="info circle icon"></i>
        <p>This member has not had any plan yet!</p>
      </div>

      <div v-else class="empty-state">
        <p>Something went wrong...</p>
      </div>
    </div>
  </div>
</template>

<script>
import { planptAPI } from "@/helpers/planptHelper";
import { memberAPI } from "@/helpers/memberHelper";
import { staffAPI } from "@/helpers/staffHelper";

export default {
  name: "planPT",
  data() {
    return {
      staffName: "",
      showDropdown: false,
      plan_pt: null,
      idMember: null,
      currentMember: "",
      trainer_id: "",
      start_time: "",
      end_time: "",
      status: "",
      notes: "",
      trainers: [],
      showAddmodal: false,
      errorMessage: "",
      successMessage: "",
    };
  },
  async mounted() {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      this.staffName = user.full_name;
    }

    const memberId = this.$route.params.id;
    this.idMember = memberId;

    if (memberId) {
      try {
        const [plans, member] = await Promise.all([
          planptAPI.viewPlan_pt_by_id(memberId),
          memberAPI.viewMemberBy_id(memberId),
        ]);
        this.plan_pt = plans;
        this.currentMember = member;
      } catch (error) {
        console.error("Error fetching plan or member:", error);
        this.plan_pt = [];
      }
    }

    try {
      const allTrainer = await staffAPI.viewAllStaff();

      this.trainers = allTrainer.filter((users) => users.role === "pt");
    } catch (err) {
      console.error("Error fetching trainers:", err);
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
    resetForm() {
      this.trainer_id = "";
      this.start_time = "";
      this.end_time = "";
      this.status = "";
      this.notes = "";
      this.errorMessage = "";
      this.successMessage = "";
    },
    closeModal() {
      this.showAddmodal = false;
      this.resetForm();
    },
    async addnewPlanPT() {
      this.errorMessage = "";
      this.successMessage = "";

      if (
        !this.trainer_id ||
        !this.status ||
        !this.start_time ||
        !this.end_time ||
        !this.notes
      ) {
        this.errorMessage = "Please fill in all required fields.";
        return;
      }

      const payload = {
        member_id: this.idMember,
        trainer_id: this.trainer_id,
        start_time: this.start_time,
        end_time: this.end_time,
        status: this.status,
        notes: this.notes,
        date: new Date().toISOString().slice(0, 10),
      };

      try {
        await planptAPI.createNewPlan_pt(payload);
        this.successMessage = "Added successfully!";

        const plans = await planptAPI.viewPlan_pt_by_id(this.idMember);
        this.plan_pt = plans;
      } catch (err) {
        this.errorMessage = "Failed to add new plan. Please try again.";
        console.error("Plan creation failed:", err);
      }
    },
  },
};
</script>

<style scoped>
.planpt-page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  font-family: "Inter", sans-serif;
  background-color: #f7f7f7;
}

.main-content {
  flex-grow: 1;
  max-width: 1200px;
  margin: 30px auto;
  width: 95%;
  padding: 20px;
}

.main-content p {
  font-size: 1.1rem;
  font-weight: 500;
  margin-bottom: 6px;
}

.current-member-name {
  font-weight: bold;
  color: #2185d0;
  text-transform: uppercase;
  font-size: 1.3rem;
  margin-right: 10px;
}

.add-plan-btn {
  margin-top: 10px;
  background-color: #2185d0 !important;
  font-size: 1rem !important;
  padding: 12px 20px !important;
  border-radius: 8px !important;
  font-weight: 600 !important;
  display: inline-flex !important;
  align-items: center;
  gap: 8px;
}

.modal-center {
  display: flex !important;
  align-items: center;
  justify-content: center;
}

.ui.standard.modal {
  width: 500px !important;
  padding: 22px !important;
  border-radius: 12px !important;
}

.ui.standard.modal .header {
  font-size: 1.4rem !important;
  font-weight: bold;
  margin-bottom: 20px;
}

.modal-actions {
  margin-top: 20px;
  text-align: right;
}

.plan-list-container {
  padding: 20px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  margin-top: 30px;
}

.plan-detail {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 25px;
}

.plan-item {
  background: #fff;
  padding: 18px;
  border-radius: 10px;
  border: 1px solid #e5e5e5;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  transition: transform 0.2s, box-shadow 0.2s;
}

.plan-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.08);
}

.plan-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px dashed #ccc;
}

.plan-status {
  font-weight: bold;
  color: #21ba45;
}

.empty-state,
.error-state {
  text-align: center;
  padding: 40px;
  margin-top: 20px;
  border-radius: 10px;
  border: 1px solid;
}

.empty-state {
  background: #e8f4ff;
  border-color: #7dc6ff;
  color: #1678c2;
}

.error-state {
  background: #ffe6e6;
  border-color: #ffb3b3;
  color: #db2828;
}

.loading-state {
  text-align: center;
  margin-top: 20px;
}

.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #1b1c1d;
  color: #fff;
  padding: 10px 22px;
}

.logo-img {
  height: 40px;
}

.menu .item {
  color: #fff;
  font-weight: 600;
  margin: 0 15px;
}

.menu .item.router-link-active {
  color: #21ba45;
}

.user-info {
  display: flex;
  align-items: center;
  position: relative;
}

.clickable-icon {
  cursor: pointer;
}

.user-info .user.circle.icon {
  font-size: 1.5rem;
  margin-left: 10px;
}

.dropdown-menu {
  position: absolute;
  top: 45px;
  right: 0;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  min-width: 100px;
  z-index: 1000;
}

.dropdown-menu .item {
  padding: 10px 18px;
  color: #333;
  display: block;
  text-align: left;
  cursor: pointer;
}

.dropdown-menu .item:hover {
  background: #f2f2f2;
}
</style>
