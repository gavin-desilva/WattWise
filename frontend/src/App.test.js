import { render, screen } from '@testing-library/react';
import App from './App';

test("renders the homepage", () => {
    render(<App />);
    expect(screen.getByText("Hello World")).toBeInTheDocument();
});