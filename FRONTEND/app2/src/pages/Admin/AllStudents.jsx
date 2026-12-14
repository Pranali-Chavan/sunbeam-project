import Navbar from "../../components/Navbar";
import { useEffect, useState } from "react";

import { useNavigate } from "react-router";
import { getAllStudents } from '../../services/studentServices';

export default function AllStudents() {

    const [items, setItems] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        console.log('ALL STUDENTS COMPONENTS LOADED')
        getStudents()
    }, [])

    const getStudents = async () => {
      const token = sessionStorage.getItem('token')
        const result = await getAllStudents(token)
        console.log('get all student function called')
        console.log(result)
        if (result.status == "success") {
            setItems(result.data)
        }
    }


    
  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2 className="text-center mb-3">All Students</h2>

         
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>Reg No</th>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Mobile No</th>
            </tr>
          </thead>
          <tbody>
            
              {items.map(s => (
                <tr>
                  <td>{s.reg_no}</td>
                  <td>{s.name}</td>
                  <td>{s.email}</td>
                  <td>{s.course_name}</td>
                  <td>{s.mobile_no}</td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </>
  );
}
