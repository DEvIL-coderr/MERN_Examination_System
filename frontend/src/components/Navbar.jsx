import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {

    const { user, logout } = useAuth();

    const navigate = useNavigate();

    const handleLogout = () => {

        logout();

        navigate("/");

    };

    return (

        <header className="navbar">

            <h2>

                Online Examination System

            </h2>

            <div className="profile">

                <span>

                    Welcome,

                    <strong>

                        {" "}

                        {user?.name}

                    </strong>

                </span>

                <button onClick={handleLogout}>

                    Logout

                </button>

            </div>

        </header>

    );

}