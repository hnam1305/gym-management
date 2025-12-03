import axios from 'axios';
import 'vue-flash-message/dist/vue-flash-message.min.css';
import { LOGIN_URL } from './config';

const handleError = fn => async (...params) => {
    try {
        return await fn(...params);
    } catch (error) {
        if (error.response && error.response.data) {
            return error.response.data; 
        }
        return { success: false, message: "Unexpected error" };
    }
};


export const loginAPI = {
    login: handleError (async payload =>{
        const res = await axios.post(LOGIN_URL, payload)
        return res.data
    })
}