import React from "react";
import "./button.css";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ children, className, ...rest }) => {
  return (
    <button {...rest} className={`pixel-button ${className ?? ""}`}>
      {children}
    </button>
  );
};
