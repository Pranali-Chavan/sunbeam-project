import axios from "axios";
import config from "./config";

export async function getAllCourses(){
    const URL = config.BASE_URL + '/courses/all_active_courses'
    const response = await axios.get(URL)
    return response.data
}

export async function getCourseById(course_id){
    //const URL = config.BASE_URL +'/admin/get_course/${course_id}'
    const URL = `${config.BASE_URL}/admin/get_course/${course_id}`;
    const response = await axios.get(URL)
    return response.data
}

export async function all_courses(token){
    const headers = {token}
    const URL = config.BASE_URL + '/admin/all_courses'
    const response = await axios.get(URL, {headers})
    return response.data
}

export async function getMyCourses(token){
    const URL = config.BASE_URL + '/student/my_courses_with_valid_videos'
    const headers = { token }
    const response = await axios.get(URL,{headers})
    console.log(response.data)
    return response.data
}

export async function edit_course(course_id, body ,token){
    const headers = {token}
    const URL = config.BASE_URL + `/admin/update_course/${course_id}`
    const response = await axios.put(URL, body, {headers})
    return response.data
}

export async function delete_course(course_id, token){
    const headers = {token}
    const URL = config.BASE_URL + `/admin/delete_course/${course_id}`
    const response = await axios.delete(URL, {headers})
    return response.data
}

export async function add_course(body, token){
    const headers = {token}
    const URL = config.BASE_URL + `/admin/add_course`
    const response = await axios.post(URL, body,{headers})
    return response.data
}