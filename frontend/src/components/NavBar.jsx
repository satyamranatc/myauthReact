import React from 'react'
import { Link } from "react-router-dom"

export default function NavBar({ isLoggedIn }) {
    return (
        <nav className="bg-gray-900 text-white p-4 shadow-md">
            <div className="container mx-auto flex justify-between items-center">
                <h2 className="text-2xl font-bold">Auth Mern</h2>
                <ul className="flex space-x-6">
                    <li>
                        <Link
                            to="/"
                            className="hover:text-gray-300 transition"
                        >
                            Home
                        </Link>
                    </li>

                    <li>
                        <Link
                            to="/service"
                            className="hover:text-gray-300 transition"
                        >
                            Service
                        </Link>
                    </li>

                    {
                        isLoggedIn ?
                            <li>
                                <Link 
                                      to="/profile"
                                    className="hover:text-gray-300 transition"
                                >
                                    Profile
                                </Link>
                            </li> :
                            <li>
                                <Link
                                    to="/auth"
                                    className="hover:text-gray-300 transition"
                                >
                                    Login
                                </Link>
                            </li>

                    }

                </ul>
            </div>
        </nav>
    )
}
