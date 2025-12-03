<template>
    <div class="ui dimmer modals visible active">
        <div class="ui standard modal visible active eye-modal">
            <div class="ui grid view-member-detail">
                
                <div class="five wide column center aligned">
                    
                    <div class="item">
                        <strong>Full name:</strong>
                        <input type="text" v-model="selectedMember.name"> 
                    </div>
                    <div class="item">
                        <strong>Phone number:</strong>
                        <input type="text" v-model="selectedMember.phone">
                    </div>
                    <div class="item">
                        <strong>Address:</strong>
                        <input type="text" v-model="selectedMember.address">
                    </div>
                    <div class="item">
                        <strong>Status:</strong>
                        <select v-model="selectedMember.status">
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>
                </div> 
                
                <div class="six wide column center aligned">
                    
                    <div class="item">
                        <strong>DoB:</strong>
                        <input type="date" v-model="selectedMember.dob">
                    </div>
                    <div class="item">
                        <strong>Plan:</strong>
                        <select v-model="selectedMember.membership_plan_id">
                            <option v-for="plan in plans" :key="plan._id" :value="plan._id">{{ plan.name }}</option>
                        </select>
                    </div>
                    <div class="item">
                        <strong>Start:</strong>
                        <input type="date" v-model="selectedMember.start_date"></input>
                    </div>
                    <div class="item">
                        <strong>End:</strong>
                        <input type="date" v-model="selectedMember.end_date"></input>
                    </div>
                </div>
                
                <div class="five wide column center aligned">
                    <div class="item">
                        <strong>Saler:</strong>
                        <select v-model="selectedMember.sale_id">
                            <option v-for="staff in staffOptions" :key="staff._id" :value="staff._id">{{ staff.full_name }}</option>
                        </select>
                    </div>
                    <div class="item">
                        <strong>Email:</strong>
                        <input type="email" v-model="selectedMember.email">
                    </div>
                    <div class="item">
                        <strong>Plan PT:</strong>
                            <a @click="pushtoPlanPTpage()" >
                                <i class="plus icon"></i>Click here to View, Add or Update Plan PT
                            </a>
                        
                    </div>
                    
                    
                </div>
            </div>
            <div class="actions">
                <button class="ui green button" @click="saveChanges">Save</button>
                <button class="ui red button" @click="$emit('close')">Cancel</button>
                <div class="item">
                        <strong>MemberID:</strong>
                        <div class="value" style="margin-top: 5px; text-align: left;">{{ selectedMember._id }}</div>
                </div>
            </div>
        </div>
    </div>
</template>
<script>


export default{
    name: 'eyeModal',
    data() {
        return {
            selectedMember: {},
            
        }
    },
    props: {
        member: {
            type: Object,
            required: true
        },
        staffs: {
            type: Array,
            required: true
        },
        plans:{
            type: Array,
            required: true
        },
        
    },
    methods: {
        saveChanges() {
            let payload = JSON.parse(JSON.stringify(this.selectedMember));

            // đảm bảo sale_id là string
            if (payload.sale_id && typeof payload.sale_id === "object") {
                payload.sale_id = payload.sale_id._id;
            }


            this.$emit("save", payload);
        },
        pushtoPlanPTpage() {
            const memberId = this.selectedMember._id
            this.$router.push({
                name: 'addplanpt',
                params: {id: memberId}
            })
            this.$emit('close')
        }
    },
    mounted() {
        
        
        this.selectedMember = JSON.parse(JSON.stringify(this.member));
        if (this.selectedMember.sale_id && typeof this.selectedMember.sale_id === "object") {
            this.selectedMember.sale_id = this.selectedMember.sale_id._id;
        }
        if (this.selectedMember.membership_plan_id && typeof this.selectedMember.membership_plan_id === "object") {
            this.selectedMember.membership_plan_id = this.selectedMember.membership_plan_id._id;
        }

        // format ngày 
        if (this.selectedMember.satart_date) {
            this.selectedMember.start_date = this.selectedMember.start_date.split("T")[0];
        }
        if (this.selectedMember.end_date) {
            this.selectedMember.end_date = this.selectedMember.end_date.split("T")[0];
        }
        if (this.selectedMember.dob) {
            this.selectedMember.dob = this.selectedMember.dob.split("T")[0];
        }

        

    
},
computed: {
    staffOptions() {
            let options = [...this.staffs];
            const currentSale = this.member.sale_id;
            if (currentSale && typeof currentSale === 'object') {
                const currentSaleId = currentSale._id;
                const exists = options.find(s => s._id === currentSaleId);
                if (!exists) {
                    options.unshift({
                        _id: currentSaleId, full_name: `${currentSale.full_name} (Deleted)` 
                    });
                }
            }
            return options;
        }
}


}
</script>
<style scoped>
.ui.dimmer.modals.visible.active {
    display: flex !important;
    justify-content: center;
    align-items: center;
    background: rgba(0, 0, 0, 0.5) !important;
    z-index: 2000 !important;
}

/* khung modal */
.eye-modal {
    position: relative;
    background: #fff;
    padding: 30px 40px;
    border-radius: 12px;
    width: 750px;
    max-width: 95%;
    box-shadow: 0 12px 40px rgba(0,0,0,0.2);
    animation: fadeIn 0.25s ease;
}

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(-8px);
  }
    to {
        opacity: 1;
        transform: translateY(0);
  }
}

/* Grid chỉnh đẹp – không bị dính vào nhau */
.view-member-detail .column {
    padding: 15px 25px !important;
}

/* mỗi item */
.view-member-detail .item {
  margin-bottom: 18px;
}

/* label */
.view-member-detail strong {
  display: block;
  color: #333;
  font-weight: 600;
  margin-bottom: 5px;
}

/* input đẹp */
.view-member-detail input,
.view-member-detail select {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #d4d4d5;
  border-radius: 6px;
  outline: none;
  font-size: 0.95em;
  transition: border-color 0.15s ease;
  background: #fafafa;
}

.view-member-detail input:focus,
.view-member-detail select:focus {
  border-color: #2185d0;
  background: #fff;
}

/* nút Save + Cancel */
.actions {
  margin-top: 25px;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.actions .ui.button {
  padding: 10px 18px !important;
  font-weight: 600 !important;
  border-radius: 6px !important;
}

</style>