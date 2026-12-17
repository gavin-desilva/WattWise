import { SignOutIcon } from "@phosphor-icons/react";
import { useNavigate } from "react-router";
import "./LogOutButton.css";

function LogOutButton() {
    const navigate = useNavigate();

    function handleLogOut() {
    localStorage.removeItem("token");
    navigate("/login");
    }

    return <button onClick={handleLogOut} className="logout_button"><SignOutIcon size={20}/>Log out</button>;
}

export default LogOutButton;
