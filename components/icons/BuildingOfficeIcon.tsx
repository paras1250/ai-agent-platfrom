import React from 'react';

export const BuildingOfficeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
        <rect x="3" y="2" width="18" height="20" rx="2"></rect>
        <path d="M9 22v-4h6v4"></path>
        <path d="M9 6h6"></path>
        <path d="M9 10h6"></path>
        <path d="M9 14h6"></path>
    </svg>
);