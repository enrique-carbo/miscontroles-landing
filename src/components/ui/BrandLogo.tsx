interface BrandLogoProps {
  className?: string;
  size?: number;
}

export function BrandLogo({ className = '', size = 28 }: BrandLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={size}
      height={size}
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M40 52C40 43.1634 47.1634 36 56 36H94C99.5 36 104.6 38.8 107.5 43.4L114.5 54.6C117.4 59.2 122.5 62 128 62H200C208.837 62 216 69.1634 216 78V116H40V52Z"
        className="fill-mc-primary"
      />
      <rect
        x="40"
        y="96"
        width="176"
        height="124"
        rx="18"
        className="fill-slate-900 dark:fill-slate-800"
      />
      <g fill="#FFFFFF">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M98 114C98 97.4315 111.431 84 128 84C144.569 84 158 97.4315 158 114V132H144V114C144 105.163 136.837 98 128 98C119.163 98 112 105.163 112 114V132H98V114Z"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M90 136C90 130.477 94.4772 126 100 126H156C161.523 126 166 130.477 166 136V180C166 185.523 161.523 190 156 190H100C94.4772 190 90 185.523 90 180V136ZM122 140H134V152H146V164H134V176H122V164H110V152H122V140Z"
        />
      </g>
    </svg>
  );
}
