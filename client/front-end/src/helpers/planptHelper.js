import axios from 'axios';
import Vue from 'vue';
import  VueFlashMessage from 'vue-flash-message';
import 'vue-flash-message/dist/vue-flash-message.min.css';
import { PLANPT_URL } from './config';

Vue.use(VueFlashMessage, {
    messageOptions: {
        timeout: 3000,
        pauseOnInteract: true,
    }
});

const vm = new Vue;
const handleError = fn => (...params) =>{
    return fn(...params).catch(error =>{
        vm.flash(`${error.response.status}: ${error.response.statusText}`, 'error')
        throw error;
    })
    };

export const planptAPI = {
    viewAllPlan_pt: handleError(async () =>{
        const res = await axios.get(PLANPT_URL);
        return res.data;
    }),

    createNewPlan_pt: handleError(async payload =>{
        const res = await axios.post(PLANPT_URL, payload);
        return res.data
    }),

    viewPlan_pt_by_id: handleError(async id =>{
        const url = id ? `${PLANPT_URL}/${id}` : PLANPT_URL;
        const res = await axios.get(url);
        return res.data;
    }),

    updatePlan_pt_by_id: handleError(async (id, payload) =>{
        const res = await axios.put(`${PLANPT_URL}/${id}`, payload);
        return res.data;
    }),

    deletePlan_pt_by_id: handleError(async id =>{
        const res = await axios.delete(`${PLANPT_URL}/${id}`);
        return res.data
    }),

    reassignPlans: handleError(async trainerId =>{
        const res = await axios.put(`${PLANPT_URL}/reassign/${trainerId}`)
        return res.data
    })


}
