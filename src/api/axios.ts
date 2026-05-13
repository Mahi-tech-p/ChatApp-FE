import axios from "axios";


const axiosInstance = axios.create({
    baseURL:`${import.meta.env.VITE_BASE_URI}`,
    withCredentials: true,
})

export default axiosInstance