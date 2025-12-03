<template>
  <div class="ui dimmer modals visible active">
    <div class="ui standard modal visible active member-modal">
      
      <div class="ui grid member-info">
        <div class="four wide column center aligned">
          <i class="huge user circle icon"></i>
        </div>
        <div class="four wide column">
          <div class="item">
            <strong>MemberId:</strong> 
            <div class="value">{{ member._id }}</div>
          </div>
          <div class="item">
            <strong>Full name:</strong> 
            <div class="value">{{ member.name }}</div>
          </div>
        </div>
        <div class="four wide column">
          <div class="item">
            <strong>Phone number:</strong> 
            <div class="value">{{ member.phone }}</div>
          </div>
          <div class="item">
            <strong>Address:</strong>
            <div class="value"></div>
          </div>
        </div>
        <div class="four wide column">
          <div class="item">
            <strong>Email:</strong> 
            <div class="value">{{ member.email }}</div>
          </div>
          <div class="item">
            <strong>DoB:</strong>
            <div class="value"></div>
          </div>
        </div>
          
        
      </div>
      <div class="content">
        <table class="ui celled table">
          <thead>
            <tr>
              <th>Action:</th>
              <th>Plan:</th>
              <th>Start:</th>
              <th>End:</th>
              <th>Status:</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="click-icon"><i @click="openEyeModal(member._id)" class="eye icon"></i></td>
              <td>{{ member.membership_plan_id.name }}</td>
              <td>{{ member.start_date }}</td>
              <td>{{ member.end_date }}</td>
              <td>{{ member.status }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="actions">
        <button class="ui red button" @click="$emit('close')">Close</button>
      </div>
    </div>
    <eyeModal v-if="selectedEye" :member="selectedEye" :staffs="staffs" :plans="plans"  @close="selectedEye = null" @save="updateMember" ></eyeModal>
    
  </div> 
</template>


<script>

import { memberAPI } from '@/helpers/memberHelper';
import eyeModal from '@/components/eyeModal.vue';
import { staffAPI } from '@/helpers/staffHelper';
import { planAPI } from '@/helpers/planHelper';


export default {
    name: 'modalMember',
    data() {
      return {
        selectedEye: null,
        staffs: [],
        plans: [],
        
      }
    },
    props : {member: {
            type: Object,
            required: true
    }},
    components: {eyeModal},
    async mounted(){
      this.staffs = await staffAPI.viewAllStaff()
      this.plans = await planAPI.viewAllPlan()
      
    },
    methods: {
      async openEyeModal(id) {
        const res = await memberAPI.viewMemberBy_id(id)
        this.selectedEye = res
      },
      async updateMember(updatedMember){
          try {
              const res = await memberAPI.updateMemberBy_id(updatedMember._id, updatedMember);

              this.$emit("updated", res);
              this.selectedEye = null;
          } catch (err) {
              console.error("Update failed:", err);
          }
      }
      
    }
}
</script>
<style scoped>
.ui.dimmer.modals.visible.active {
  display: flex !important;
  justify-content: center;
  align-items: center;
  background: rgba(0, 0, 0, 0.5);
}

.member-modal {
  background: white;
  padding: 25px;
  border-radius: 10px;
  width: 600px;
  box-shadow: 0 5px 30px rgba(0, 0, 0, 0.2);
}

.member-info .item {
  margin: 8px 0;
}
.click-icon i {
  cursor: pointer;
  margin: 0 5px;
  transition: color 0.5 s ease;
}

.click-icon i:hover {
  color: #0707f0; 
}
</style>