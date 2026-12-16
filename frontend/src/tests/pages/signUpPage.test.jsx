import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import { useNavigate } from "react-router";
import { MemoryRouter } from "react-router-dom";
import { SignUpPage } from "../../pages/SignUpPage";


const mockedNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
    ...jest.requireActual("react-router-dom"),
    useNavigate: () => mockedNavigate
}));

jest.mock("../../config", () => ({
    BACKEND_URL: "http://127.0.0.1:8000"
}));

global.fetch = jest.fn();

async function completeSignUpForm(
    username = "testuser",
    email = "test@example.com",
    password = "TeamApollo1234",
    confirmPassword = "TeamApollo1234"
) {

    const usernameInputEl = screen.getByLabelText("Username:");
    const emailInputEl = screen.getByLabelText("Email:");
    const passwordInputEl = screen.getByLabelText("Password:");
    const confirmPasswordInputEl = screen.getByLabelText("Retype password:");
    const submitButtonEl = screen.getByRole("submit-button")

    if (username) await userEvent.type(usernameInputEl, username);
    if (email) await userEvent.type(emailInputEl, email);
    if (password) await userEvent.type(passwordInputEl, password);
    if (confirmPassword) await userEvent.type(confirmPasswordInputEl, confirmPassword);

    await userEvent.click(submitButtonEl);
}

// global.fetch = vi.fn(); to mock fetch in tests

describe("Sign Up Page", () => {
    beforeEach(() => {
        jest.resetAllMocks();
    });

    test("Allows a user to sign up with all correct details", async () => {
        global.fetch.mockResolvedValue({
            ok: true,
            json: async () => ({ message: "Account created successfully!" })
        });

        render(<MemoryRouter>
            <SignUpPage/>
        </MemoryRouter>);

        await completeSignUpForm();

        expect(global.fetch).toHaveBeenCalledTimes(1);
        
        // check correct url and request method
        expect(global.fetch).toHaveBeenCalledWith(
            "http://127.0.0.1:8000/api/register/",
            expect.objectContaining({
                method: "POST",
                headers: {"Content-Type": "application/json"}
            })
        );

        // check fetch was called
        expect(global.fetch).toHaveBeenCalledWith(
            expect.any(String),
            expect.objectContaining({
                body: JSON.stringify({
                    username: "testuser",
                    email: "test@example.com",
                    password: "TeamApollo1234"
                })
            })
        );

        // check redirect (update to login once implemented)
        await waitFor(() => {
            expect(mockedNavigate).toHaveBeenCalledWith("/");
        });
    })
})