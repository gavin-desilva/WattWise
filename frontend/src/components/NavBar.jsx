import { Link, NavLink } from "react-router-dom";
import LogOutButton from "./LogOutButton";
import { LightningIcon, ChartBarIcon } from "@phosphor-icons/react";
import "./NavBar.css"

// update the isPublic to show "/" when public, "/dashboard" when not once this is sorted
// also update the dashboard link to go to this
export default function NavBar({ isPublic = !localStorage.getItem("token") }) {
    return (
        <nav className="nav">
            <div className="nav-logo">
                <Link to={isPublic ? "/": "/"}>
                    <>
                        <LightningIcon size={22} weight="regular"/>
                        <span>WattWise</span>
                    </>
                </Link>
            </div>
            {isPublic ? 
                <div className="public-nav-actions">
                    <Link to="/register" className="public-nav-user">Sign Up</Link>
                    <Link to="/login" className="public-nav-user">Log In</Link>
                </div>
            :
            <>
                <ul className="nav-list">
                    <li className="nav-item">
                        <NavLink to="/" className="nav-link">{({ isActive }) => (
                            <>
                                <ChartBarIcon size={22} weight={isActive ? "fill": "regular"}/>
                                <span>Dashboard</span>
                            </>
                            )}
                        </NavLink>
                    </li>
                    <li className="nav-item">
                        <LogOutButton/>
                    </li>
                </ul>
            </>
            }
        </nav>
    )

}