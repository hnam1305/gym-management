import axios from 'axios';
import Vue from 'vue';
import  VueFlashMessage  from 'vue-flash-message';
import 'vue-flash-message/dist/vue-flash-message.min.css';
import { MEMBER_URL } from './config';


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
    

export const memberAPI = {
    viewAllMembers: handleError(async (searchText = null) => {
    let config = {};
    if (searchText) {
        config = { params: { q: searchText } };
    } else {
        config = {};
    }
    const res = await axios.get(MEMBER_URL, config);
    return res.data;
}),

    createNewMember: handleError(async payload =>{
        const res = await axios.post(MEMBER_URL, payload)
        return res.data
    }),

    viewMemberBy_id: handleError(async id =>{
        const url = id ? `${MEMBER_URL}/${id}` : MEMBER_URL;
        const res = await axios.get(url);
        return res.data;
    }),

    updateMemberBy_id: handleError(async (id,payload) =>{
        const res = await axios.put(`${MEMBER_URL}/${id}`, payload);
        return res.data;
    }),

    deleteMemberBy_id: handleError (async id =>{
        const res = await axios.delete(`${MEMBER_URL}/${id}`);
        return res.data;
    }),
};
    
