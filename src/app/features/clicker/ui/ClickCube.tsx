import React from "react";
import { useClicker } from "@/features/clicker/model";

type Props = {
  imageSrc: string;
};

export const ClickCube: React.FC<Props> = ({ imageSrc }) => {
  const { canClick, click } = useClicker();

  return (
    <button
      type="button"
      className={`clicker-cube ${!canClick ? "clicker-cube--disabled" : ""}`}
      onClick={click}
      disabled={!canClick}
      aria-label="Click airplane"
    >
      <img
        src={imageSrc}
        alt="Fighter"
        className="clicker-plane-img"
        draggable={false}
      />
    </button>
  );
};
