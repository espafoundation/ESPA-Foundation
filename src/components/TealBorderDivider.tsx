import React from 'react';

interface TealBorderDividerProps {
  className?: string;
}

export default function TealBorderDivider({ className = '' }: TealBorderDividerProps) {
  return (
    <div
      role="presentation"
      aria-hidden="true"
      className={`w-full h-[44px] bg-[#FAF6EA] bg-[url('/Website%20Border-02.png')] bg-repeat-x bg-[length:227px_44px] bg-left-top overflow-hidden shrink-0 m-0 p-0 ${className}`.trim()}
    />
  );
}
