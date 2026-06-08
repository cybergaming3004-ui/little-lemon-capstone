import { render, screen } from "@testing-library/react";
import BookingForm from './BookingForm';

test('Renders the BookingForm heading', () => {
    render(<BookingForm />);
    const headingElement = screen.getByText(/Little Lemon - Table Booking/i);
    expect(headingElement).toBeInTheDocument();
});