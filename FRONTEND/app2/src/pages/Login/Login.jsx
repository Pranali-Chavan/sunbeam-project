import { useContext, useState } from "react";
import { useNavigate } from 'react-router'
import { loginUser } from '../../services/userServices'
import { toast } from 'react-toastify'
import { LoginContext } from '../../App'

import "./Login.css";

function Login() {
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const navigate = useNavigate();

	const { loginStatus, setLoginStatus } = useContext(LoginContext)


	// Close button handler
	const handleClose = () => {
		navigate('/')
	};



	const signin = async () => {
		if (email == '')
			toast.warn('email must be entered')
		else if (password == '')
			toast.warn('password must be entered')
		else {

			const result = await loginUser(email, password)
			console.log(result)

			if (result.status == 'success') {
				// dynamic navigation -> useNavigate()
				sessionStorage.setItem('token', result.data.token)
				sessionStorage.setItem('email', result.data.email)
				sessionStorage.setItem('role', result.data.role)
				setLoginStatus(true)
				navigate('/')
				toast.success('Login successful')
			}
			else
				toast.error(result.error)

		}
	}



	return (
		<div className="login-container d-flex justify-content-center align-items-center vh-100">

			<div className="card login-card shadow-lg p-4">
				<button
					type="button"
					className="btn-close float-end"
					aria-label="Close"
					onClick={handleClose}
				></button>
				{/* Cartoon-style image */}
				<div className="text-center mb-3">
					<img
						src="https://cdn-icons-png.flaticon.com/512/2922/2922510.png"
						alt="Cartoon Avatar"
						className="login-avatar"
					/>
				</div>


				<h3 className="text-center mb-4 text-primary fw-bold">Welcome !</h3>

				<div>
					{/* Email Field */}
					<div className="mb-3">
						<label htmlFor="email" className="form-label fw-semibold">
							Email
						</label>
						<input
							type="email"
							className="form-control form-control-lg"
							id="email"
							placeholder="Enter your email"
							onChange={event => setEmail(event.target.value)}
							required
						/>
					</div>

					{/* Password Field */}
					<div className="mb-3">
						<label htmlFor="password" className="form-label fw-semibold">
							Password
						</label>
						<input
							type="password"
							className="form-control form-control-lg"
							id="password"
							placeholder="Enter your password"
							onChange={event => setPassword(event.target.value)}
							required
						/>
					</div>

					{/* Login Button */}
					<div className="d-grid">
						<button type="submit" className="btn btn-login btn-lg" onClick={signin}>
							Login
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}

export default Login;
