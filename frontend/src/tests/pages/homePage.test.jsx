import { MemoryRouter, Routes, Route } from "react-router-dom";
import { render, screen} from "@testing-library/react";
import { HomePage } from "../../pages/HomePage";
import userEvent from "@testing-library/user-event";

describe("HomePage", () => {
    test("Displays welcome header and intro text", () => {
        render(<MemoryRouter>
                <HomePage/>
                </MemoryRouter>);
        expect(screen.getByRole("heading", {name: /welcome to wattwise/i})).toBeInTheDocument();
        expect(screen.getByText("Find the cheapest and greenest times to use electricity")).toBeInTheDocument();
    })
    test("There's a signup link and it points to right path", () => {
        render(<MemoryRouter>
                <HomePage/>
                </MemoryRouter>);
        expect(screen.getByRole("link", {name: /sign up/i})).toBeInTheDocument();
        expect(screen.getByRole("link", {name: /sign up/i})).toHaveAttribute("href", "/register");
            
    })
    // Unskip this when login is built
    test.skip("There's a login link and it points to right path", () => {
        render(<MemoryRouter>
                <HomePage/>
                </MemoryRouter>);
        expect(screen.getByRole("link", {name: /log in/i})).toBeInTheDocument();
        expect(screen.getByRole("link", {name: /log in/i})).toHaveAttribute("href", "/login");
            
    })
    test("Sign up link shows the sign up page", () => {
        render(
            <MemoryRouter initialEntries={["/"]}>
                <Routes>
                    <Route path="/" element={<HomePage/>}/>
                    <Route path="/register" element={<div>Register page</div>}/>
                </Routes>
            </MemoryRouter>);

        const SUlink = screen.getByRole("link", {name: /sign up/i})
        userEvent.click(SUlink)
        expect(screen.getByText("Register page")).toBeInTheDocument();

    })
})