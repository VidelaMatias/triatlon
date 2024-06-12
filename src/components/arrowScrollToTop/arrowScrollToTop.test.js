import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import ArrowToTopButton from  './arrowScrollToTop.tsx'
import '@testing-library/jest-dom/extend-expect';
import ReactTestUtils from 'react-dom/test-utils';

describe('Arrow to top page button', ()=> {

    it('Button Arrow to Top Page Render', ()=> {
        render(<ArrowToTopButton />);
        const button = screen.getByRole('button');
        expect(button).toBeInTheDocument();
        expect(button).toHaveClass('border-none mr-5 float-right bg-bgYellow w-12 h-12 rounded-full pointer flex items-center justify-center text-xl hover:bg-buttonHover');
      });

      it('contains an SVG element', () => {
        render(<ArrowToTopButton />);
        const svg = screen.getByRole('img', { hidden: true });
        expect(svg).toBeInTheDocument();
        expect(svg).toHaveAttribute('xmlns', 'http://www.w3.org/2000/svg');
      });

      it('calls scrollToTop when button is clicked', () => {
        render(<ArrowToTopButton />);
        window.scrollTo = jest.fn(); 
    
        const button = screen.getByRole('button');
        act(() => {
            fireEvent.click(button);
        });
        expect(window.scrollTo).toHaveBeenCalledWith({
          top: 0,
          behavior: 'smooth'
        });
      });
});