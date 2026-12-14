import axios from "axios";
import config from "./config";

export async function all_videos(token){
    const headers = {token}
    const URL = config.BASE_URL + '/video/fetch_all_videos'
    const response = await axios.get(URL, {headers})
    return response.data
}


export async function addVideo(body, token) {
  const headers = { token };
  const URL = config.BASE_URL + "/video/add";
  const response = await axios.post(URL, body, { headers });
  return response.data;
}

export async function edit_Video(video_id,body,token) {
    const headers ={ token };
    const URL = config.BASE_URL + `/video/update/${video_id}`
    const response = await axios.put(URL,body,{ headers });
    return response.data
}

export async function delete_Video(video_id,token) {
    const headers ={ token };
    const URL = config.BASE_URL + `/video/delete/${video_id}`
    const response = await axios.delete(URL,{ headers });
    return response.data
}
