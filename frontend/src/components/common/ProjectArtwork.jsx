import { useId } from "react";
export default function ProjectArtwork({ mobile = false }) {
  const patternId = useId();
  return (
    <svg
      className="project-artwork"
      viewBox="0 0 400 230"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={patternId}
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1" cy="1" r=".8" fill="currentColor" opacity=".2" />
        </pattern>
      </defs>
      <rect width="400" height="230" fill={`url(#${patternId})`} />
      {mobile ? (
        <>
          <path
            d="M45 166L102 91L177 143L264 64L355 109"
            stroke="currentColor"
            strokeOpacity=".18"
            strokeWidth="25"
            strokeLinejoin="round"
          />
          <circle
            cx="283"
            cy="86"
            r="39"
            stroke="currentColor"
            strokeDasharray="4 5"
            opacity=".4"
          />
          <circle cx="283" cy="86" r="7" fill="currentColor" />
          <rect
            x="142"
            y="22"
            width="106"
            height="188"
            rx="20"
            fill="var(--art-surface)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x="178"
            y="32"
            width="34"
            height="4"
            rx="2"
            fill="currentColor"
            opacity=".4"
          />
          <rect
            x="154"
            y="52"
            width="82"
            height="85"
            rx="8"
            fill="currentColor"
            opacity=".08"
          />
          <path
            d="M164 117l20-29 16 14 26-34"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="199" cy="92" r="5" fill="currentColor" />
          <path
            d="M158 156h54m-54 10h72m-72 10h38"
            stroke="currentColor"
            strokeOpacity=".4"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="195" cy="193" r="4" fill="currentColor" opacity=".5" />
        </>
      ) : (
        <>
          <rect
            x="50"
            y="34"
            width="300"
            height="170"
            rx="10"
            fill="var(--art-surface)"
            stroke="currentColor"
            strokeOpacity=".5"
          />
          <path
            d="M50 62H350M111 62V204"
            stroke="currentColor"
            strokeOpacity=".2"
          />
          <circle cx="65" cy="48" r="3" fill="currentColor" opacity=".7" />
          <circle cx="77" cy="48" r="3" fill="currentColor" opacity=".4" />
          <circle cx="89" cy="48" r="3" fill="currentColor" opacity=".2" />
          <path
            d="M64 81h31m-31 16h23m-23 16h26m-26 16h19"
            stroke="currentColor"
            strokeOpacity=".35"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <rect
            x="129"
            y="78"
            width="122"
            height="9"
            rx="3"
            fill="currentColor"
            opacity=".4"
          />
          {[130, 199, 268].map((x) => (
            <g key={x}>
              <rect
                x={x}
                y="103"
                width="53"
                height="37"
                rx="5"
                fill="currentColor"
                opacity=".08"
              />
              <path
                d={`M${x + 10} 115h24m-24 12h15`}
                stroke="currentColor"
                strokeOpacity=".6"
                strokeWidth="2"
              />
            </g>
          ))}
          <path
            d="M132 180l32-16 27 7 36-19 31 9 33-16 26 7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M131 188h187" stroke="currentColor" opacity=".2" />
          <rect
            x="286"
            y="22"
            width="77"
            height="30"
            rx="6"
            fill="var(--art-surface)"
            stroke="currentColor"
            strokeOpacity=".5"
          />
          <path
            d="M298 37l4 4 8-9m10 5h28"
            stroke="currentColor"
            strokeWidth="2"
          />
        </>
      )}
    </svg>
  );
}
