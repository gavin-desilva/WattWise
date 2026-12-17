import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import { LoginPage } from "../../pages/LoginPage";
import { userLogin } from "../../services/userServices";


const mockedNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
    ...jest.requireActual("react-router-dom"),
    useNavigate: () => mockedNavigate
}));

jest.mock("../../config", () => ({
    BACKEND_URL: "http://127.0.0.1:8000"
}));

jest.mock("../../services/userServices", () => ({
    userLogin: jest.fn()
}));

async function completeLoginForm(
    username = "testuser",
    password = "TeamApollo1234"
) {

    const usernameInputEl = screen.getByLabelText("Username:");
    const passwordInputEl = screen.getByLabelText("Password:");
    const submitButtonEl = screen.getByRole("submit-button")

    if (username) await userEvent.type(usernameInputEl, username);
    if (password) await userEvent.type(passwordInputEl, password);

    await userEvent.click(submitButtonEl);
}

// global.fetch = vi.fn(); to mock fetch in tests

describe("Log in Page", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test("Allows a user to log in with all correct details", async () => {
        userLogin.mockResolvedValue({
            response: { ok: true },
            data: { access: "fake-access-token",
                refresh: "fake-refresh-token" }
        });

        render(<MemoryRouter>
            <LoginPage/>
        </MemoryRouter>);

        await completeLoginForm();

        expect(userLogin).toHaveBeenCalledTimes(1);
        
        // check correct url and request method
        expect(userLogin).toHaveBeenCalledWith(
            "testuser",
            "TeamApollo1234"
        );
    });

    // update to /dashboard when ready
    test("Navigates to / on successful log in", async () => {
        userLogin.mockResolvedValue({
            response: { ok: true },
            data: { access: "fake-access-token",
                refresh: "fake-refresh-token" }
        });

        render(<MemoryRouter>
            <LoginPage/>
        </MemoryRouter>);

        await completeLoginForm();

        expect(userLogin).toHaveBeenCalledTimes(1);

        await waitFor(() => {
            expect(mockedNavigate).toHaveBeenCalledWith("/");
        });
    });

    test("Does not redirect on unsuccessful log in", async () => {
        userLogin.mockRejectedValue(new Error("Error logging in"));

        render(<MemoryRouter>
            <LoginPage/>
        </MemoryRouter>);

        await completeLoginForm();

        expect(userLogin).toHaveBeenCalledTimes(1);

        await waitFor(() => {
            expect(mockedNavigate).not.toHaveBeenCalled();
        });
    });

    test("Displays an error when the password is incorrect", async () => {
        userLogin.mockResolvedValue({
            response: { ok: false, status: 401 },
            data: {
                detail: "No active account found with the given credentials"
            }
        });

        render(<MemoryRouter>
            <LoginPage/>
        </MemoryRouter>);
    
        await completeLoginForm("testuser", "WrongPassword1234");

        expect(await screen.findByText("Incorrect username or password, please try again.")).toBeInTheDocument();
        expect(userLogin).toHaveBeenCalledTimes(1);
    });

    test("Displays an error when the form is submitted with empty inputs", async () => {
        render(<MemoryRouter>
            <LoginPage/>
        </MemoryRouter>);
    
        await completeLoginForm("", "", "", "");

        expect(await screen.findByText("All details are required!")).toBeInTheDocument();
        expect(userLogin).not.toHaveBeenCalled();
    });
});