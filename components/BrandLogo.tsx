import React from "react";

interface BrandLogoProps {
  compact?: boolean;
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white shadow-sm">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 3C9.2 3 7.5 4.4 6.7 6.3C5.8 8.3 5.2 10.6 5.9 13.7C6.4 16.1 7.2 19.6 8.6 20.5C9.5 21.1 10.3 19.7 10.8 17.5C11.2 15.8 11.6 15.1 12 15.1C12.4 15.1 12.8 15.8 13.2 17.5C13.7 19.7 14.5 21.1 15.4 20.5C16.8 19.6 17.6 16.1 18.1 13.7C18.8 10.6 18.2 8.3 17.3 6.3C16.5 4.4 14.8 3 12 3Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 8.5C10.3 9.4 11.1 9.8 12 9.8C12.9 9.8 13.7 9.4 14.5 8.5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-base font-bold tracking-tight text-slate-900">
          Aurelia Dental
        </span>
        {!compact && (
          <span className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.14em] text-teal-700">
            Studio · Pune
          </span>
        )}
      </span>
    </span>
  );
}
