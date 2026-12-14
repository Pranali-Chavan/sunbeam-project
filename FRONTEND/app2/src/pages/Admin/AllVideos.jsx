import Navbar from "../../components/Navbar";
import { useEffect, useState } from "react";
import { all_videos, delete_Video } from "../../services/videoServices";
import { useNavigate } from 'react-router';
import binImage from '../../assets/bin.png';
import editImage from '../../assets/edit.png';
import { toast } from "react-toastify";

function AllVideos() {
  const [videos, setVideos] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadVideos();
  }, []);

  const loadVideos = async () => {
    const token = sessionStorage.getItem('token');
    const result = await all_videos(token);
    if(result.status === 'success') setVideos(result.data);
  };

  const editvideo = (video_id) => {
    navigate(`/edit_video/${video_id}`);
  }

  const deletevideo = async (video_id) => {
    const token = sessionStorage.getItem("token");
    const result = await delete_Video(video_id, token);
    if (result.status === "success") {
      toast.success("Video deleted successfully");
      navigate('/');
    } else {
      toast.error("Failed to delete video");
    }
  } 

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2 className="text-center mb-4">All Videos</h2>

        <div className="table-responsive">
          <table className="table table-bordered table-striped table-hover align-middle">
            <thead className="table-dark text-center">
              <tr>
                <th>ID</th>
                <th>Course</th>
                <th>Title</th>
                <th>Description</th>
                <th>Youtube URL</th>
                <th>Added At</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {videos.map(v => (
                <tr key={v.video_id} className="text-center align-middle">
                  <td>{v.course_id}</td>
                  <td>{v.course_name}</td>
                  <td>{v.title}</td>
                  <td className="text-truncate" style={{maxWidth: "150px"}} title={v.description}>{v.description}</td>
                  <td className="text-truncate" style={{maxWidth: "150px"}} title={v.youtube_url}>{v.youtube_url}</td>
                  <td>{v.added_at}</td>
                  <td>
                    <div className="d-flex justify-content-center gap-2">
                      <button 
                        className="btn btn-warning btn-sm d-flex align-items-center justify-content-center"
                        onClick={() => editvideo(v.video_id)}
                      >
                        <img src={editImage} alt="Edit" style={{ width: "20px", height: "20px" }}/>
                      </button>
                      <button 
                        className="btn btn-danger btn-sm d-flex align-items-center justify-content-center"
                        onClick={() => deletevideo(v.video_id)}
                      >
                        <img src={binImage} alt="Delete" style={{ width: "20px", height: "20px" }}/>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default AllVideos;
