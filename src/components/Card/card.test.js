import React from "react";
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Card from './card.tsx';

describe('Card Component', () => {
    

    test('render card', () => {
        const title = 'Test Title';
        const description = 'Test Description';
        const image = '/test-image.jpg';
        const btnLabel = 'Test Button';
        const btnLink = '/test-link';

        render(<Card title={title} description={description} image={image} btnLabel={btnLabel} btnLink={btnLink} />);   

        expect(screen.getByText(title)).toBeInTheDocument();
        expect(screen.getByText(description)).toBeInTheDocument();
        expect(screen.getByText(btnLabel)).toBeInTheDocument();
        expect(screen.getByRole('link', { name: btnLabel })).toHaveAttribute('href', btnLink);    
        expect(screen.getByRole('img')).toHaveAttribute('alt', title);
    }) 

})