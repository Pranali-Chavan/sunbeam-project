import axios from "axios";
import config from "./config";

export async function getAllStudents(token){
    const headers = {token}
    const URL = config.BASE_URL + '/admin/all_students'
    const response = await axios.get(URL, {headers})
    return response.data
}