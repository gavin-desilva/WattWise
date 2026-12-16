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
    });

    // change to /login once implemented
    test("Navigates to / on successful signup", async () => {
        global.fetch.mockResolvedValue({
            ok: true,
            json: async () => ({ message: "Account created successfully!" })
        });

        render(<MemoryRouter>
            <SignUpPage/>
        </MemoryRouter>);

        await completeSignUpForm();

        expect(global.fetch).toHaveBeenCalledTimes(1);

        await waitFor(() => {
            expect(mockedNavigate).toHaveBeenCalledWith("/");
        });
    });

    test("Does not redirect on unsuccessful signup", async () => {
        global.fetch.mockRejectedValue(new Error("Error signing up"));

        render(<MemoryRouter>
            <SignUpPage/>
        </MemoryRouter>);

        await completeSignUpForm();

        expect(global.fetch).toHaveBeenCalledTimes(1);

        await waitFor(() => {
            expect(mockedNavigate).not.toHaveBeenCalled();
        });
    });

    test("Displays an error when the password is less than 8 characters long", async () => {
        render(<MemoryRouter>
            <SignUpPage/>
        </MemoryRouter>);
    
        await completeSignUpForm("testuser", "test@example.com", "Pass", "Pass");

        expect(await screen.findByText("Password must be at least 8 characters long!")).toBeInTheDocument();
        expect(global.fetch).not.toHaveBeenCalled();
    });

    test("Displays an error when the password is missing a capital letter", async () => {
        render(<MemoryRouter>
            <SignUpPage/>
        </MemoryRouter>);
    
        await completeSignUpForm("testuser", "test@example.com", "password", "password");

        expect(await screen.findByText("Password must contain at least 1 capital letter!")).toBeInTheDocument();
        expect(global.fetch).not.toHaveBeenCalled();
    });

    test("Displays an error when the password is missing a capital letter and less than 8 chars", async () => {
        render(<MemoryRouter>
            <SignUpPage/>
        </MemoryRouter>);
    
        await completeSignUpForm("testuser", "test@example.com", "passwor", "passwor");

        expect(await screen.findByText("Password must be at least 8 characters long and contain at least 1 capital letter!")).toBeInTheDocument();
        expect(global.fetch).not.toHaveBeenCalled();
    });

    test("Displays an error when passwords don't match", async () => {
        render(<MemoryRouter>
            <SignUpPage/>
        </MemoryRouter>);
    
        await completeSignUpForm("testuser", "test@example.com", "TeamApollo1234", "TeamApollo123");

        expect(await screen.findByText("Passwords do not match!")).toBeInTheDocument();
        expect(global.fetch).not.toHaveBeenCalled();
    });

    test("Displays an error when the form is submitted with empty inputs", async () => {
        render(<MemoryRouter>
            <SignUpPage/>
        </MemoryRouter>);
    
        await completeSignUpForm("", "", "", "");

        expect(await screen.findByText("All details are required!")).toBeInTheDocument();
        expect(global.fetch).not.toHaveBeenCalled();
    });

    test("Displays an error when the email is already registered", async () => {
        global.fetch.mockResolvedValue({
        ok: false,
        json: async () => ({
            email: ["A user with this email already exists."]
        })
    });
        render(<MemoryRouter>
            <SignUpPage/>
        </MemoryRouter>);
    
        await completeSignUpForm();

        expect(await screen.findByText("A user with this email already exists.")).toBeInTheDocument();
        expect(global.fetch).toHaveBeenCalledTimes(1);
        expect(mockedNavigate).not.toHaveBeenCalled();
    });
})