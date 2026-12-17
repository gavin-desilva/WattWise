import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import NavBar from "../../components/NavBar";

describe("NavBar", () => {
    test("renders the navigation bar", () => {
        render(<BrowserRouter><NavBar/></BrowserRouter>)
    expect(screen.getByRole("navigation")).toBeTruthy();
    })

    test("renders the WattWise logo", () => {
        render(<BrowserRouter><NavBar/></BrowserRouter>)
        expect(screen.getByText("WattWise")).toBeTruthy();
    })

    test("Wattwise logo links to the / page", () => {
        render(<BrowserRouter><NavBar/></BrowserRouter>)
        const logoLink = screen.getByRole("link", {name: "WattWise"});
        expect(logoLink.getAttribute("href")).toBe("/");
    })

    test("Dashboard link exists and points to the dashboard page", () => {
        render(<BrowserRouter><NavBar isPublic={false}/></BrowserRouter>)
        const feedLink = screen.getByRole("link", {name: "Dashboard"});
        expect(feedLink.getAttribute("href")).toBe("/");
    })
    
    test("renders the log out button", () => {
        render(<BrowserRouter><NavBar isPublic={false}/></BrowserRouter>)
        const button = screen.getByRole("button", {name: "Log out"});
        expect(button).toBeTruthy();
    })

    test("displays the login link when isPublic prop is true", () => {
        render(
            <BrowserRouter>
            <NavBar isPublic={true}/>
            </BrowserRouter>
        )

        const loginLink = screen.getByRole("link", {name: "Log In"});
        expect(loginLink.getAttribute("href")).toBe("/login");
    })

    test("does not display authenticated navigation when isPublic prop is true", () => {
        render(
            <BrowserRouter>
            <NavBar isPublic={true}/>
            </BrowserRouter>
        )

        const feedLink = screen.queryByRole("link", { name: "Dashboard" });
        expect(feedLink).toBeNull();

        const logoutButton = screen.queryByRole("button", { name: "Log out" });
        expect(logoutButton).toBeNull();
    })
    
    test("displays public navigation when isPublic is omitted and no token exists", () => {
        localStorage.removeItem("token");

        render(<BrowserRouter><NavBar/></BrowserRouter>);

        expect(screen.getByRole("link", {name: "Log In"})).toBeTruthy();
    });
});

