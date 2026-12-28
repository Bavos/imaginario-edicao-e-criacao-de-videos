import React from "react";
import { AbsoluteFill } from "remotion";
import { H, SAFE, W } from "./constants";

interface SafeAreaGuidesProps {
  visible?: boolean;
}

export const SafeAreaGuides: React.FC<SafeAreaGuidesProps> = ({ visible = false }) => {
  if (!visible) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 99 }}>
      {/* Top 14% */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: W,
          height: SAFE.top,
          backgroundColor: "rgba(239, 68, 68, 0.14)",
          borderBottom: "2px dashed rgba(239, 68, 68, 0.7)",
        }}
      />
      {/* Bottom 22% */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: W,
          height: SAFE.bottom,
          backgroundColor: "rgba(239, 68, 68, 0.14)",
          borderTop: "2px dashed rgba(239, 68, 68, 0.7)",
        }}
      />
      {/* Right 14% */}
      <div
        style={{
          position: "absolute",
          top: SAFE.top,
          right: 0,
          width: SAFE.right,
          height: H - SAFE.top - SAFE.bottom,
          backgroundColor: "rgba(245, 158, 11, 0.12)",
          borderLeft: "2px dashed rgba(245, 158, 11, 0.7)",
        }}
      />
    </AbsoluteFill>
  );
};
