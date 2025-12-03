<template>
  <div>
    <table class="ui table">
      <thead>
        <tr>
          <th>No</th>
          <th>Full name</th>
          <th>Phone number</th>
          <th>Plan</th>
          <th>Start</th>
          <th>End</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(Member, i) in Members" :key="i">
          <td>{{ i + 1 }}</td>

          <td @click="openModal(Member._id)" class="click-name">{{ Member.name }}</td>

          <td>{{ Member.phone }}</td>

          <td>{{ Member.membership_plan_id.name }}</td>

          <td>{{ Member.start_date }}</td>

          <td>{{ Member.end_date }}</td>

          <td>{{ Member.status }}</td>
        </tr>
      </tbody>
    </table>

    <modalMember
      v-if="selectedMember"
      :member="selectedMember"
      @close="selectedMember = null"
      @updated="refreshMember"
    ></modalMember>
  </div>
</template>

<script>
import modalMember from "@/components/MemberDetail.vue";

import { memberAPI } from "@/helpers/memberHelper";

export default {
  name: "Members",

  data() {
    return {
      Members: [],

      selectedMember: null,
    };
  },

  props: ["searchText"],

  async mounted() {
    this.Members = await memberAPI.viewAllMembers();
  },

  components: { modalMember },
  watch: {
    async searchText(newValue) {
      // Gọi API trực tiếp y hệt như trong mounted, nhưng truyền thêm newValue
      this.Members = await memberAPI.viewAllMembers(newValue);
    },
  },

  methods: {
    async openModal(id) {
      const res = await memberAPI.viewMemberBy_id(id);

      this.selectedMember = res;
    },

    refreshMember(updatedMember) {
      const index = this.Members.findIndex((m) => m._id === updatedMember._id);

      if (index !== -1) {
        this.Members.splice(index, 1, updatedMember); //splice: thay doi1 mang 1 cach reactive
      } //array.splice(index, sl xoa, phan tu them moi    )

      if (this.selectedMember && this.selectedMember._id === updatedMember._id) {
        this.selectedMember = updatedMember;
      }
    },
  },
};
</script>

<style scoped>
.click-name:hover {
  cursor: pointer;

  text-decoration: underline;

  transition: 0.2s ease;

  color: #506c8d;
}
</style>
