import React from "react";
import { Link } from "react-router-dom";

export const MainMenuPage: React.FC = () => {
  return (
    <div>
      <h1>Mini Games</h1>

      <ul>
        <li>
          <Link to="/clicker">Game 1 – Clicker</Link>
        </li>
        <li>
          <Link to="/drive">Game 2 – Drive</Link>
        </li>
        <li>
          <Link to="/gartic">Game 3 – Gartic</Link>
        </li>
      </ul>
    </div>
  );
};
