import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function DashboardLayout({
    children
}) {

    return (

        <div className="dashboard-container">

            <Sidebar />

            <div className="dashboard-main">

                <Navbar />

                <div className="dashboard-content">

                    {children}

                </div>

            </div>

        </div>

    );

}