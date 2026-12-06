interface IconProps {
  className?: string;
}

export function MenuIcon({ className = "size-6 shrink-0" }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18 18v2H6v-2h12zm3-7v2H3v-2h18zm-3-7v2H6V4h12z" />
    </svg>
  );
}

export function CarouselArrowIcon({
  direction,
}: {
  direction: "previous" | "next";
}) {
  return (
    <svg
      className={`size-6 shrink-0 ${direction === "previous" ? "rotate-180" : ""}`}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M11 1.13406C11.4783 0.857982 12.0901 1.02201 12.3662 1.50027C15.8653 7.5609 20.2664 10.4286 21.8721 11.0725C22.7089 11.408 22.7089 12.5926 21.8721 12.928C20.2664 13.572 15.8653 16.4396 12.3662 22.5003C12.0901 22.9785 11.4783 23.1426 11 22.8665C10.5217 22.5904 10.3577 21.9786 10.6338 21.5003C12.9675 17.4582 15.7121 14.6968 17.9375 13.0003H2C1.44772 13.0003 1 12.5526 1 12.0003C1 11.448 1.44772 11.0003 2 11.0003H17.9375C15.7121 9.30378 12.9675 6.54238 10.6338 2.50027C10.3577 2.02199 10.5217 1.41019 11 1.13406Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function FaqArrowIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        isOpen ? "-rotate-90" : "rotate-90"
      }`}
    >
      <path
        d="M7.33333 0.75604C7.65219 0.571988 8.06006 0.681337 8.24414 1.00018C10.5769 5.0406 13.5109 6.95239 14.5814 7.38169C15.1393 7.60531 15.1393 8.39505 14.5814 8.61867C13.5109 9.04797 10.5769 10.9598 8.24414 15.0002C8.06006 15.319 7.65219 15.4284 7.33333 15.2443C7.01449 15.0602 6.90514 14.6524 7.08919 14.3335C8.645 11.6388 10.4747 9.79784 11.9583 8.66685H1.33333C0.965143 8.66685 0.666667 8.36837 0.666667 8.00018C0.666667 7.63199 0.965143 7.33351 1.33333 7.33351H11.9583C10.4747 6.20252 8.645 4.36159 7.08919 1.66685C6.90514 1.34799 7.01449 0.940125 7.33333 0.75604Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function CookieIcon({ className = "size-5 shrink-0" }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
      <path d="M8.5 8.5v.01" />
      <path d="M16 15.5v.01" />
      <path d="M12 12v.01" />
    </svg>
  );
}
