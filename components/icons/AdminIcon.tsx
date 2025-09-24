import React from 'react';

export const AdminIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    <path d="M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"></path>
    <path d="M15.5 15.5c-2-1-4.5-1-6.5 0"></path>
  </svg>
);