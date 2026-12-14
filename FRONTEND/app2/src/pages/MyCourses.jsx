import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";

import { useNavigate } from "react-router";
import { getMyCourses } from "../services/courseServices";

export default function MyCourses() {

  const [items, setItems] = useState([])
  const [openIndex, setOpenIndex] = useState(null)

  const navigate = useNavigate()

  const formatDate = (date) => {
  if (!date) return ""

  const d = new Date(date)

  const day = d.getDate()
  const month = d.toLocaleString("en-US", { month: "short" }) // Nov
  const year = d.getFullYear()

  return `${day} ${month} ${year}`
}

  useEffect(() => {
    getCourses()
  }, [])

  const getCourses = async () => {
    const token = sessionStorage.getItem('token')
    const result = await getMyCourses(token)

    if (result.status === "success") {
      setItems(result.data)
    }
  }

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <div className="row">
          {items.map((e, index) => (
            <div className="col-12 mb-3" key={index}>
              <div className="border rounded">

                {/* Header */}
                <div
                  className="d-flex justify-content-between align-items-center p-3 bg-light"
                  style={{ cursor: "pointer" }}
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                >
                  <div>
                    <strong>{e.course_name}</strong><br />
                    <small>
                      Start: {formatDate(e.start_date)} | End: {formatDate(e.end_date)}
                    </small>
                  </div>
                  <span
                    style={{
                      transform:
                        openIndex === index ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "0.3s"
                    }}
                  >
                    ⌄
                  </span>
                </div>

                {/* Body */}
                {openIndex === index && (
                  <div className="p-3 border-top">
                    <strong>Videos</strong>

                    {e.videos && e.videos.length > 0 ? (
                      e.videos.map((video, vIndex) => (
                        <div className="mt-2" key={vIndex}>
                          <a href="#" className="text-primary">
                            {video.title}
                          </a>
                          <br />
                          <small className="text-muted">
                            Added: {formatDate(video.added_at)}
                          </small>
                        </div>
                      ))
                    ) : (
                      <p className="text-muted mt-2">
                        No videos available
                      </p>
                    )}
                  </div>
                )}

              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}