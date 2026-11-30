import axios from "axios";
const API=axios.create({
    baseURL: import.meta.url.VITE_API_URL,
})
export default API;