import React from 'react'
import '@testing-library/jest-dom/extend-expect';
import { fireEvent, render } from '@testing-library/react'
import Header from './header'

describe('render menu items', () => {
    it('renders items', () => {
        const component = render(<Header/>);
        expect(component.container).toHaveTextContent('Biografía')
        expect(component.container).toHaveTextContent('Calendario')
        expect(component.container).toHaveTextContent('Resultados')
        expect(component.container).toHaveTextContent('Mejores Tiempos')
    })
})

test('click on toggle', () => {

    const mockHandler = jest.fn();

    const component = render(<Header/>);
    const button = component.getAllByText('menu-btn');
    fireEvent.click(button);
    console.log(button)
    })