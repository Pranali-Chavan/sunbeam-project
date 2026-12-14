import Navbar from "../../components/Navbar";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { getAllCourses } from "../../services/courseServices";
import { edit_Video } from "../../services/videoServices";
import { useNavigate, useParams } from "react-router";

function EditVideo() {
  const [courses, setCourses] = useState([]);
  const [courseId, setCourseId] = useState("");
  const [title, setTitle] = useState("");
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate()

  const { video_id } = useParams()

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      const result = await getAllCourses();

      if (result.status === "success" && Array.isArray(result.data)) {
        setCourses(result.data);
      } else {
        setCourses([]);
        toast.warn("No courses found");
      }
    } catch (err) {
      toast.error("Unable to load courses");
      setCourses([]);
    }
  };

  const editVideo = async () => {
    if 
      (courseId === "") toast.warn("Please select course");
    else if
      (title === "") toast.warn("Please enter video title");
    else if
      (youtubeUrl === "") toast.warn("Please enter YouTube URL");
    else {
          const token = sessionStorage.getItem("token");
          const body = {
          course_id: Number(courseId),
          title,
          youtube_url: youtubeUrl,
          description,
        };

        
        const res = await edit_Video(video_id, body, token);
        if (res.status === "success") {
          toast.success("Video edited successfully");
          setCourseId("");
          setTitle("");
          setYoutubeUrl("");
          setDescription("");
          navigate('/all_videos')
        } else {
          toast.error( "Failed to edit video");
        }
      } 
    
  };

  return (
    <>
      <Navbar />

      <div className="container mt-5">
        <div className="card shadow p-4 mx-auto" style={{ maxWidth: "500px" }}>
          <h4 className="text-center mb-4"> Edit Video </h4>

          <select
            className="form-select mb-3"
            value={courseId}
            onChange={(e) => setCourseId(e.target.value)}
          >
            <option value="">
              {courses.length === 0 ? "No courses available" : "Select a course"}
            </option>
            {courses.map((c) => (
              <option key={c.course_id} value={c.course_id}>
                {c.course_name}
              </option>
            ))}
          </select>

         
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Video title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

      
          <input
            type="text"
            className="form-control mb-3"
            placeholder="YouTube URL"
            value={youtubeUrl}
            onChange={(e) => setYoutubeUrl(e.target.value)}
          />

          <textarea
            className="form-control mb-3"
            placeholder="Description"
            rows="3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button className="btn btn-primary w-100" onClick={editVideo}>
            Update Video
          </button>
        </div>
      </div>
    </>
  );
}

export default EditVideo;
