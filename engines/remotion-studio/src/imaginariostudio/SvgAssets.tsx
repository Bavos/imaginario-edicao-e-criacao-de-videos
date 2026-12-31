import React from "react";

interface IconProps {
  size?: number;
  color?: string;
}

export const CompassIcon: React.FC<IconProps> = ({ size = 40, color = "#FFFFFF" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9.5" stroke={color} strokeWidth="2.2" />
    <polygon points="15.8,8.2 13.5,13.5 8.2,15.8 10.5,10.5" fill={color} />
  </svg>
);

export const FeatherIcon: React.FC<IconProps> = ({ size = 40, color = "#FFFFFF" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M20.2 3.8C16.5 3.5 11.4 6.2 8.2 10.4L5 19L13.6 15.8C17.8 12.6 20.5 7.5 20.2 3.8Z"
      stroke={color}
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path d="M5 19L14.5 9.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const WaveIcon: React.FC<IconProps> = ({ size = 40, color = "#FFFFFF" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M4 12V12.01M8 8V16M12 4V20M16 7V17M20 11V13" stroke={color} strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);

export const CubeIcon: React.FC<IconProps> = ({ size = 40, color = "#FFFFFF" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" stroke={color} strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M12 12L20 7.5M12 12L4 7.5M12 12V21" stroke={color} strokeWidth="2.2" strokeLinejoin="round" />
  </svg>
);

export const ShieldCheckIcon: React.FC<IconProps> = ({ size = 40, color = "#FFFFFF" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 3L19.5 6V11.8C19.5 16.4 16.3 19.9 12 21.5C7.7 19.9 4.5 16.4 4.5 11.8V6L12 3Z"
      stroke={color}
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path d="M8.5 12.2L11 14.7L15.8 9.6" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const SparkleIcon: React.FC<IconProps> = ({ size = 34, color = "#FACC15" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"
      fill={color}
    />
  </svg>
);

export const CheckCircleIcon: React.FC<IconProps> = ({ size = 36, color = "#10B981" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" fill={color} />
    <path d="M7.5 12.3L10.6 15.4L16.8 9.2" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CursorSvg: React.FC<{ size?: number }> = ({ size = 44 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <path
      d="M6 4L25 14.5L16.5 17L13.5 26L6 4Z"
      fill="#0F172A"
      stroke="#FFFFFF"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
  </svg>
);
