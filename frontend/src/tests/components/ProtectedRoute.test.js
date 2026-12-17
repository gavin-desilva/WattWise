
import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import ProtectedRoute from "../../components/ProtectedRoute";

describe("ProtectedRoute", () => {

    beforeEach(() => {
        localStorage.clear();
    });

    test("redirects to login when user has no token", async () => {
        const router = createMemoryRouter(
            [
                {
                    element: <ProtectedRoute />,
                    children: [
                        {
                            path: "/dashboard",
                            element: <h1>Dashboard</h1>,
                        },
                    ],
                },
                {
                    path: "/login",
                    element: <h1>Login Page</h1>,
                },
            ],
            {
                initialEntries: ["/dashboard"],
            }
        );
        render(<RouterProvider router={router} />);

        expect(await screen.findByText("Login Page")).toBeInTheDocument();

        expect(screen.queryByText("Dashboard")).not.toBeInTheDocument();
    });

    test("allows access when a user has a token", () => {
        localStorage.setItem("token", "fake-access-token");

        const router = createMemoryRouter(
            [
                {
                    element: <ProtectedRoute />,
                    children: [
                        {
                            path: "/dashboard",
                            element: <h1>Dashboard</h1>,
                        },
                    ],
                },
                {
                    path: "/login",
                    element: <h1>Login Page</h1>,
                },
            ],
            {
                initialEntries: ["/dashboard"],
            }
        );

        render(<RouterProvider router={router} />);

        expect(screen.getByText("Dashboard")).toBeInTheDocument();

        expect(screen.queryByText("Login Page")).not.toBeInTheDocument();
    });
});