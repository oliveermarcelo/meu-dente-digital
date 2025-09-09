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
      <path d="M9.36 2.71a2.23 2.23 0 0 1 2.23 1.25l.42 1.1a2 2 0 0 0 1.99 1.44h.1a2 2 0 0 0 1.99-1.44l.42-1.1A2.23 2.23 0 0 1 18.64 2.7c.41 0 .8.22 1.04.58.24.36.33.8.21 1.23l-.42 1.39a2 2 0 0 0 .58 2.23l1.1 1.1a2.23 2.23 0 0 1 0 3.16l-1.1 1.1a2 2 0 0 0-.58 2.23l.42 1.39c.12.43.03.87-.21 1.23a1.45 1.45 0 0 1-1.04.58 2.23 2.23 0 0 1-2.23-1.25l-.42-1.1a2 2 0 0 0-1.99-1.44h-.1a2 2 0 0 0-1.99 1.44l-.42 1.1a2.23 2.23 0 0 1-2.23 1.25 1.45 1.45 0 0 1-1.04-.58c-.24-.36-.33-.8-.21-1.23l.42-1.39a2 2 0 0 0-.58-2.23l-1.1-1.1a2.23 2.23 0 0 1 0-3.16l1.1-1.1a2 2 0 0 0 .58-2.23l-.42-1.39a1.45 1.45 0 0 1 .21-1.23c.24-.36.63-.58 1.04-.58z" />
      <path d="M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
    </svg>
  );
}
