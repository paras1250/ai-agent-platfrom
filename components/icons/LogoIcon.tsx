import React from 'react';

// This is a new custom icon representing the "Conversio AI" brand logo.
export const LogoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    {...props}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M20.5 2H3.5C2.67 2 2 2.67 2 3.5v13C2 17.33 2.67 18 3.5 18H9v3l4-3h7.5c.83 0 1.5-.67 1.5-1.5v-13C22 2.67 21.33 2 20.5 2zM17 8a1 1 0 110-2 1 1 0 010 2zm-8-1h6a1 1 0 110-2H9a1 1 0 110 2zm3 5a1 1 0 11-2 0 1 1 0 012 0zm-1-1h8a1 1 0 110-2H9a1 1 0 110 2zm2 4a1 1 0 11-2 0 1 1 0 012 0zm-1-1h4a1 1 0 110-2H9a1 1 0 110 2z"
    />
  </svg>
);
