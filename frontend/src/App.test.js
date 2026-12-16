import { render, screen } from "@testing-library/react";
import App from "./App";

jest.mock("react-router-dom", () => ({
    createBrowserRouter: jest.fn(() => ({})),
    RouterProvider: () => <div>Router Provider</div>,
}));

test("renders the application", () => {
    render(<App />);

    expect(screen.getByText("Router Provider")).toBeInTheDocument();
});