
import axios from "axios";

const httpRequest = axios.create({
    baseURL : "https://api01.f8team.dev/api",
});

httpRequest.interceptors.request.use((config)=> {

    const accessToken = localStorage.getItem("access_token");
    if(accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`
    }
    return config;

})

axios.interceptors.response.use((response) => {
    return response.data
})

let isReFreshing = false;
let queueJob = [];

async function sendRefreshToken(config , refreshToken) {
        isReFreshing = true;
        const response = await axios
         .post(`${config.baseURL}/auth/refresh-token` , {
          refresh_token : refreshToken
        });
       
        const { access_token  , refresh_token } = response.data;
        localStorage.setItem("access_token", access_token);
        localStorage.setItem('refresh_token' , refresh_token);
}

httpRequest.interceptors.response.use((response) => response.data,

 async (error) => {
    const refreshToken = localStorage.getItem("refresh_token")
    if(error.status === 401 ) {
        console.log("token cần được refresh");
        const original = error.config;
        console.log(original)

        try {
           if(isReFreshing) {
            await new Promise((resolve , reject) => {
                queueJob.push({resolve , reject});
            })
           }else {
             await sendRefreshToken(original , refreshToken);
             queueJob.forEach(job => job.resolve());
           }
            
        return await httpRequest.request(original)
        } catch (error) {
            queueJob.forEach(job => job.reject());
            return Promise.reject(error);
        }finally {
        isReFreshing = false;  
        queueJob = [];         
}
        
    }
  }
)
    


export default httpRequest;