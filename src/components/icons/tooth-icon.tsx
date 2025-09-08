import type { SVGProps } from 'react';

export function ToothIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M9.36 2.71a2.23 2.23 0 0 1 2.33-2.21h.52a2.23 2.23 0 0 1 2.33 2.21l.1.41a2.23 2.23 0 0 0 2.21 2.33h.41a2.23 2.23 0 0 1 2.21 2.33v.52a2.23 2.23 0 0 1-2.21 2.33h-.41a2.23 2.23 0 0 0-2.21 2.33l-.1.41a2.23 2.23 0 0 1-2.33 2.21h-.52a2.23 2.23 0 0 1-2.33-2.21l-.1-.41a2.23 2.23 0 0 0-2.21-2.33h-.41a2.23 2.23 0 0 1-2.21-2.33v-.52a2.23 2.23 0 0 1 2.21-2.33h.41a2.23 2.23 0 0 0 2.21-2.33z" />
      <path d="M5.5 15.5l-1 4" />
      <path d="M18.5 15.5l1 4" />
      <path d="M12 15.5V22" />
    </svg>
  );
}
