import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event"
import { BrowserRouter, MemoryRouter, useLocation } from "react-router-dom";

import LogOutButton from "../../components/LogOutButton";

const LocationDisplay = () => {
    const {pathname} = useLocation();

    return <p>{pathname}</p>
}

describe("LogOutButton", () => {
    afterEach(() => {
        localStorage.removeItem("token");
    })
    
    test("removes the token from localStorage when the log out button is clicked", async () => {
        localStorage.setItem("token", "testToken")
        render(
        <BrowserRouter>
            <LogOutButton/>
        </BrowserRouter>
    );

    const logOutButton = screen.getByRole("button", {name: "Log out"});

    await userEvent.click(logOutButton);

    expect(localStorage.getItem("token")).toBeNull(); 

    })

    test("navigates to the home page when the logout button is clicked", async () => {
        render(
        <MemoryRouter initialEntries={["/dashboard"]}>
            <LocationDisplay/>
            <LogOutButton/>
        </MemoryRouter>);
        
        const initialLocation = screen.getByRole("paragraph");
        expect(initialLocation.textContent).toBe("/dashboard");

        const logOutButton = screen.getByRole("button", {name: "Log out"});
        await userEvent.click(logOutButton);

        const finalLocation = screen.getByRole("paragraph");
        expect(finalLocation.textContent).toBe("/");
    })
})