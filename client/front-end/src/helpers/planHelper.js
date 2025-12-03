import Vue from 'vue';
import axios from 'axios';
import  VueFlashMessage  from 'vue-flash-message';
import 'vue-flash-message/dist/vue-flash-message.min.css';
import { PLAN_URL } from './config';


Vue.use(VueFlashMessage, {
    messageOptions: {
        timeout: 3000,
        pauseOnInteract: true
}
    }
)

const vm = new Vue()
const handleError = fn => (...params) =>{
    return fn(...params).catch(error =>{
        vm.flash(`${error.response.status}: ${error.response.statusText}`, 'error')
    });
}
    

export const planAPI ={
    viewAllPlan: handleError(async () =>{
        const res = await axios.get(`${PLAN_URL}`)
        return res.data;
    }),

    createNewPlan: handleError(async payload =>{
        const res = await axios.post(PLAN_URL, payload);
        return res.data;
    }),

    viewPlanBy_id: handleError(async id =>{
        const url = id ? `${PLAN_URL}/${id}` : PLAN_URL;
        const res = await axios.get(url);
        return res.data;
    }),

    updatePlanBy_id: handleError(async (id, payload )  =>{
        const res = await axios.put(`${PLAN_URL}/${id}`, payload);
        return res.data;
    }),

    deletePlanBy_id: handleError(async id =>{
        const res= await axios.delete(`${PLAN_URL}/${id}`);
        return res.data;
    })
}
