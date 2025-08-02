import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import TawkMessenger from "../components/TawkMessenger";
import { useLocation } from "react-router-dom";
import HeroSection from "../components/ui/HeroSection";

import image1 from '../components/images/img1.png'
import medicine from '../components/images/medicine.png'
import symptom from '../components/images/symptom.png'
import { useEffect } from "react";


export default function Home() {


    useEffect(() => {
        // Dynamically load the Google Font
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = "https://fonts.googleapis.com/css2?family=Poppins:wght@600&display=swap"; // Poppins font
        document.head.appendChild(link);
    }, []);
    const location = useLocation();
    const hideOnRoutes = ["/login", "/register"];

    const shouldShowTawk = !hideOnRoutes.includes(location.pathname);
    return (
        <>
            <div className="min-h-screen bg-gradient-to-tr from-teal-50 via-white to-purple-100">
                <Navbar />
                <HeroSection />
                <div className="max-w-7xl mx-auto px-6 py-10">
                    <h1
                        style={{
                            fontSize: '5rem',
                            fontWeight: '800',
                            textAlign: 'center',
                            color: 'transparent',
                            background: 'linear-gradient(90deg, #D5006D, #9C1F8A)',
                            backgroundClip: 'text',
                            WebkitBackgroundClip: 'text',
                            letterSpacing: '1px',
                            textShadow: '2px 2px 5px rgba(0, 0, 0, 0.3)',
                            padding: '0.5rem',
                            fontFamily: 'Poppins, sans-serif', // Poppins font for modern style
                        }}
                    >
                        We care for you
                    </h1>

                    {/* Add margin-top to ensure space between the header and the next section */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
                        <Card
                            title="Upload Prescription"
                            description="Submit and get a list of your medicines"
                            link="/prescription"
                            color="from-teal-400 to-teal-600"
                            image={image1} // Provide image path here
                        />
                        <Card
                            title="Symptom Checker"
                            description="Get medicine suggestions based on symptoms"
                            link="/symptoms"
                            color="from-purple-400 to-purple-600"
                            image={symptom} // Provide image path here
                        />
                        <Card
                            title="Medicine Schedule"
                            description="View your medicine timings"
                            link="/schedule"
                            color="from-indigo-400 to-indigo-600"
                            image={medicine} // Provide image path here
                        />
                    </div>
                </div>
            </div>
            {shouldShowTawk && <TawkMessenger />}
        </>
    );
}

function Card({ title, description, link, color, image }) {
    return (
        <Link
            to={link}
            className="p-6 bg-white rounded-2xl shadow-xl border hover:scale-105 transform transition duration-300 ease-in-out group relative overflow-hidden w-full"
        >
            <div className={`absolute inset-0 opacity-20 bg-gradient-to-br ${color} pointer-events-none`}></div>
            <div className="relative z-10 text-center">
                {/* Larger Image */}
                <div className="mb-6">
                    <img src={image} alt={title} className="w-30 h-30 mx-auto object-cover rounded-full" />
                </div>
                <h2 className="text-xl font-bold text-gray-800 group-hover:text-teal-700 transition">
                    {title}
                </h2>
                <p className="mt-2 text-gray-600 group-hover:text-gray-800 transition">
                    {description}
                </p>
                <div className="mt-4 text-sm text-teal-700 font-semibold group-hover:underline">
                    Get Started →
                </div>
            </div>
        </Link>
    );
}
