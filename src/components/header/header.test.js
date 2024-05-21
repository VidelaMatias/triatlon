import '@testing-library/jest-dom/extend-expect';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';


import Header from './header';

describe('Header Component', () => {
    test('renders correctly', () => {
        render(<Header />);
        expect(screen.getByTestId('biography-link')).toBeInTheDocument();
        expect(screen.getByTestId('results-link')).toBeInTheDocument();
        expect(screen.getByTestId('calendar-link')).toBeInTheDocument();
        expect(screen.getByTestId('records-link')).toBeInTheDocument();
        expect(screen.getByTestId('biography-link-mobile')).toBeInTheDocument();
        expect(screen.getByTestId('results-link-mobile')).toBeInTheDocument();
        expect(screen.getByTestId('calendar-link-mobile')).toBeInTheDocument();
        expect(screen.getByTestId('records-link-mobile')).toBeInTheDocument();
    });

    test('Render button and test if burger button exists', () => {
        const { getByTestId } = render(<Header />);
        const button = getByTestId('menu-btn');
        expect(button).toBeInTheDocument();
    });

    test('toggles menu visibility on button click', () => {
        render(<Header />);
        const button = screen.getByTestId('menu-btn');
        const menu = document.querySelector('.mobile-menu');

        expect(menu).toHaveClass('hidden');

        fireEvent.click(button);
        expect(menu).not.toHaveClass('hidden');

        fireEvent.click(button);
        expect(menu).toHaveClass('hidden');
    });


});
