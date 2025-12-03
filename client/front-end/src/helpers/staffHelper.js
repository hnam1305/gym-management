import axios from 'axios';
import Vue from 'vue';
import  VueFlashMessage  from 'vue-flash-message';
import 'vue-flash-message/dist/vue-flash-message.min.css';
import { STAFF_URL} from './config';

Vue.use(VueFlashMessage, {
    messageOptions: {
        timeout: 3000,
        pauseOnInteract: true
    }
})

const vm = new Vue();
const handleError = fn => (...params) =>{
    return fn(...params).catch(error =>{
        vm.flash(`${error.response.status}: ${error.response.statusText}`, 'error');
    });
}
    

export const staffAPI = {
    viewAllStaff: handleError(async ()=>{
        const res = await axios.get(STAFF_URL);
        return res.data;
    }),

    createNewStaff: handleError(async payload =>{
        const res = await axios.post(STAFF_URL, payload);
        return res.data
    } ),

    viewStaffBy_id: handleError(async id =>{
        const url = id ? `${STAFF_URL}/${id}` : STAFF_URL;
        const res = await axios.get(url);
        return res.data;
    }),

    updateStaffBy_id: handleError(async(id,payload) =>{
        const res = await axios.put(`${STAFF_URL}/${id}`, payload)
        return res.data
    }),

    deleteStaffBy_id: handleError(async id =>{
        const res = await axios.delete(`${STAFF_URL}/${id}`);
        return res.status;
    }),

    
}