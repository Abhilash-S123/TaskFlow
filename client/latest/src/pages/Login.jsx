import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppProvider";
import toast from "react-hot-toast"; 


function Login() {
   const {axios, setToken} =  useContext(AppContext)
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        console.log({ email, password });

       try {
        const {data} = await axios.post('/api/user/login',{email, password})
         if (data.status) {
            console.log("data:", data);
             console.log("data:", data.token);
            
          setToken(data.token);
          
        axios.defaults.headers.common["token"] = data.token;
        localStorage.setItem('token', data.token)
        toast.success(data.message);
      }
       } catch (error) {
         toast.error(error.response.data.message)
       }
        
       
    };

    return (
        <div className="container min-vh-100 d-flex align-items-center justify-content-center">

            <div className="card shadow border-0 p-4"
                style={{ maxWidth: "420px", width: "100%" }}>

                <div className="text-center mb-4">
                    <h2 className="fw-bold text-primary">
                        TaskFlow
                    </h2>
                    <p className="text-muted">
                        Welcome back! Sign in to continue.
                    </p>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label className="form-label">
                            Email address
                        </label>

                        <input
                            type="email"
                            className="form-control"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">
                            Password
                        </label>

                        <input
                            type="password"
                            className="form-control"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                    >
                        Login
                    </button>

                </form>

                <p className="text-center mt-4 mb-0">
                    Don't have an account?{" "}
                    <Link to="/register" className="text-decoration-none">
                        Register
                    </Link>
                </p>

            </div>
        </div>
    );
}

export default Login;
