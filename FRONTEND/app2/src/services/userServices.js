import config from './config'
import axios from 'axios'
//service for login
export async function loginUser(email ,password){
    const URL = config.BASE_URL + "/auth/login"
    const body = {email,password}
//call the backend - using axios
const response = await axios.post(URL,body)//resolving the promise by await and async and gives promise to take it in response
return response.data
}

export async function registerUser(name, email, course_id, mobile_no,token) {
    const URL = config.BASE_URL + '/student/register-to-course'
    const body = { name, email, course_id, mobile_no}
    const headers = {token}
    const response = await axios.post(URL, body,{headers})
    return response.data
}

//new api to get the details of particular student loged in 
export async function getProfile(email){
    const token=sessionStorage.getItem("token")
    const headers={token:token}
    const URL =config.BASE_URL+"/student/my-profile"
   
    const res=await axios.get(URL,{headers})
    return res.data
}

export async function changePassword(newPassword,confirmPassword) {
    const URL=config.BASE_URL+"/student/change_password"
    const body={newPassword,confirmPassword}
     const token=sessionStorage.getItem("token")
    const headers={token:token}
    const res=await axios.put(URL,body,{headers})
    return res.data
}