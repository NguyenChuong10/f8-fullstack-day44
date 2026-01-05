
import axios from "axios";


const  httpRequestTodos  = axios.create({
        baseURL : import.meta.env.VITE_BASE_API,
})

export default httpRequestTodos;