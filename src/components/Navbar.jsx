import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";
import { getDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import { useNavigate } from 'react-router-dom';

// Styled components for the navbar and user text
import styled from "styled-components";

const NavbarWrapper = styled.nav`
    background: linear-gradient(90deg, rgb(234, 234, 234) 0%, rgb(129, 129, 129) 100%);
    box-shadow: 0 4px 6px rgba(118, 118, 118, 0.1);
    padding: 1rem 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
`;

const UsernameText = styled.span`
    font-size: 1.1rem;
    font-weight: bold;
    color: white;
    text-align: center;
    display: flex;
    align-items: center;
`;

export default function Navbar() {
    const [user, setUser] = useState(null);
    const [userData, setUserData] = useState(null);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (currentUser) {
                setUser(currentUser);

                const userRef = doc(db, "users", currentUser.uid);
                const userSnapshot = await getDoc(userRef);
                if (userSnapshot.exists()) {
                    setUserData(userSnapshot.data());
                }
            } else {
                navigate('/login');
                setUser(null);
                setUserData(null);
            }
        });

        return () => unsubscribe();
    }, [navigate]);

    return (
        <NavbarWrapper>
            {/* Logo */}
            <Link to="/" className="text-2xl font-bold text-white">
                <span className="inline-block px-4 py-2 bg-gradient-to-r from-indigo-600 to-pink-500 text-white text-lg font-semibold rounded-md shadow-md">
                    Prescripto Ai
                </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex space-x-4">
                {user ? (
                    <>
                        <UsernameText>
                            Hey, {userData?.username}
                        </UsernameText>
                        <button
                            onClick={async () => {
                                await auth.signOut(); // Sign out
                                window.location.href = "/login"; // Force reload and redirect
                            }}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="text-indigo-600 hover:underline">Login</Link>
                        <Link to="/register" className="text-indigo-600 hover:underline">Register</Link>
                    </>
                )}
            </div>

            {/* Hamburger Icon for Small Screens */}
            <div className="lg:hidden">
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="text-white focus:outline-none"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4 6h16M4 12h16M4 18h16"
                        />
                    </svg>
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="lg:hidden bg-teal-700 p-4 absolute top-16 left-0 w-full z-10">
                    <div className="flex flex-col items-center">
                        {user ? (
                            <>
                                <p className="text-white text-xl mb-4">Hey, {userData?.username}</p>
                                <button
                                    onClick={async () => {
                                        await auth.signOut();
                                        window.location.href = "/login";
                                    }}
                                    className="text-white mb-4"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-white hover:text-teal-200 mb-4">Login</Link>
                                <Link to="/register" className="text-white hover:text-teal-200 mb-4">Register</Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </NavbarWrapper>
    );
}
