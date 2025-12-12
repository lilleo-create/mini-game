import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import { MainMenuPage } from "@/pages/MainMenu";
import { GameClickerPage } from "@/pages/GameClicker";
import { GameDrivePage } from "@/pages/GameDrive";
import { GameGarticPage } from "@/pages/GameGartic";

export const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainMenuPage />} />
        <Route path="/clicker" element={<GameClickerPage />} />
        <Route path="/drive" element={<GameDrivePage />} />
        <Route path="/gartic" element={<GameGarticPage />} />
      </Routes>
    </BrowserRouter>
  );
};
