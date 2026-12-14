import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { registerUser } from '../services/userServices'
import { toast } from 'react-toastify'
import Navbar from '../components/Navbar'

function Register() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [course_id, setCourseId] = useState('')
    const [mobile, setMobile] = useState('')
    const navigate = useNavigate()

    const signup = async () => {
        if (name == '')
            toast.warn('name must be entered')
        else if (email == '')
            toast.warn('email must be entered')
        else if (course_id == '')
            toast.warn('course must be entered')
        else if (mobile == '')
            toast.warn('mobile must be entered')
        else {
            const token = sessionStorage.getItem('token')
            const result = await registerUser(name, email, course_id, mobile, token)
            console.log(result)
            if (result.status == 'success') {
                navigate('/')
                toast.success('user registered successfully')
            } else
                toast.error(result.error)
        }
    }

    return (
        <div>
            <Navbar />
            <div className='container w-50'>
                <div className=" mt-3 mb-3">
                    <label for="inputName" className="form-label">Name</label>
                    <input type="text" className="form-control" id="inputName" placeholder="Enter name" onChange={e => setName(e.target.value)} required />
                </div>

                <div className="mb-3">
                    <label for="inputEmail" className="form-label">Email</label>
                    <input type="email" className="form-control" id="inputEmail" placeholder="Enter email" onChange={e => setEmail(e.target.value)} required />
                </div>

                <div className="mb-3">
                    <label for="inputnumber" className="form-label">course id</label>
                    <input type="number" className="form-control" id="inputnumber" placeholder="Enter CourseId" onChange={e => setCourseId(e.target.value)} required />
                </div>

                <div className="mb-3">
                    <label for="inputMobile" className="form-label">Mobile</label>
                    <input type="tel" className="form-control" id="inputMobile" placeholder="Enter Mobile number" onChange={e => setMobile(e.target.value)} required />
                </div>


                <div className="mb-3">
                    <button className="btn btn-success" onClick={signup}>RegisterTocourse</button>
                </div>

                <div>
                    Already have an account? then to login <Link to='/login' >Click Here</Link>
                </div>
            </div>
        </div>
    )
}

export default Register