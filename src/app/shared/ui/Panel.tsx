import React from "react";
import "./panel.css";

interface PanelProps {
  children: React.ReactNode;
  className?: string;
}

export const Panel: React.FC<PanelProps> = ({ children, className }) => {
  return <div className={`pixel-panel ${className ?? ""}`}>{children}</div>;
};
