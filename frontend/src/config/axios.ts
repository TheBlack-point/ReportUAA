import axios from 'axios';
const apiURL = import.meta.env.VITE_API_URL;

export const client = axios.create({
    baseURL: apiURL,
    timeout: 500,
    headers: {
        'Accept':'application/json',
    }
});

client.interceptors.request.use(conf => {
    const token = sessionStorage.getItem('token');
    if(token) {
        conf.headers.Authorization = `Bearer ${token}`;
    }
    return conf;
},
    (error) => Promise.reject(error)
);