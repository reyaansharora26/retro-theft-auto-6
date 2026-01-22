import React, { useEffect, useRef, useState } from 'react';
import { Game3D } from './components/Game3D';
import { Car, Crosshair, Heart, Target } from 'lucide-react';

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [inVehicle, setInVehicle] = useState(false);
  const [health, setHealth] = useState(100);
  const [ammo, setAmmo] = useState(30);
  const [money, setMoney] = useState(0);
  const [wantedLevel, setWantedLevel] = useState(0);
  const [currentMission, setCurrentMission] = useState<string | null>(null);
  const [missionProgress, setMissionProgress] = useState(0);

  return (
    <div className="w-full h-screen bg-black relative overflow-hidden">
      {!isPlaying ? (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-900 via-blue-900 to-black">
          <div className="text-center space-y-8 p-8">
            <h1 className="text-7xl font-bold text-white mb-4 tracking-wider">
              TORONTO UNDERGROUND
            </h1>
            <p className="text-2xl text-gray-300 mb-8 italic">
              The 6ix. Where Dreams and Crime Collide.
            </p>
            <button
              onClick={() => setIsPlaying(true)}
              className="px-12 py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white text-xl font-bold rounded-lg hover:from-red-700 hover:to-orange-700 transition-all transform hover:scale-105 shadow-2xl"
            >
              START GAME
            </button>
            <div className="text-gray-400 text-sm mt-8 space-y-2 max-w-md mx-auto">
              <p className="text-lg font-bold text-white mb-3">CONTROLS</p>
              <div className="grid grid-cols-2 gap-2 text-left">
                <p>WASD - Move</p>
                <p>Mouse - Look Around</p>
                <p>SHIFT - Run</p>
                <p>E - Enter/Exit Vehicle</p>
                <p>SPACE - Jump/Handbrake</p>
                <p>Left Click - Shoot</p>
                <p>Right Click - Aim</p>
                <p>R - Reload</p>
                <p>1-3 - Switch Weapon</p>
                <p>F - Accept Mission</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
          <Game3D 
            onVehicleChange={setInVehicle}
            onHealthChange={setHealth}
            onAmmoChange={setAmmo}
            onMoneyChange={setMoney}
            onWantedChange={setWantedLevel}
            onMissionChange={setCurrentMission}
            onMissionProgress={setMissionProgress}
          />
          
          {/* HUD */}
          <div className="absolute top-4 left-4 text-white space-y-2">
            {/* Health Bar */}
            <div className="bg-black/70 px-4 py-3 rounded backdrop-blur-sm border border-red-900/50">
              <div className="flex items-center gap-3">
                <Heart className="text-red-500" size={20} fill="currentColor" />
                <div className="w-32">
                  <div className="bg-red-900/30 h-3 rounded-full overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-red-600 to-red-400 h-full transition-all"
                      style={{ width: `${health}%` }}
                    />
                  </div>
                </div>
                <span className="text-sm font-bold">{health}</span>
              </div>
            </div>

            {/* Wanted Level */}
            {wantedLevel > 0 && (
              <div className="bg-black/70 px-4 py-2 rounded backdrop-blur-sm border border-yellow-900/50">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-400 text-sm font-bold">WANTED</span>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <div 
                        key={i}
                        className={`w-4 h-4 ${i < wantedLevel ? 'bg-yellow-400' : 'bg-gray-600'}`}
                        style={{ clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)' }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Ammo */}
            <div className="bg-black/70 px-4 py-3 rounded backdrop-blur-sm border border-orange-900/50">
              <div className="flex items-center gap-3">
                <Crosshair className="text-orange-400" size={20} />
                <span className="text-sm font-bold">{ammo} / ∞</span>
              </div>
            </div>

            {/* Money */}
            <div className="bg-black/70 px-4 py-2 rounded backdrop-blur-sm border border-green-900/50">
              <p className="text-green-400 font-bold">${money.toLocaleString()}</p>
            </div>
          </div>

          {/* Vehicle HUD */}
          {inVehicle && (
            <div className="absolute bottom-4 left-4">
              <div className="bg-black/70 px-6 py-3 rounded backdrop-blur-sm border border-blue-900/50 flex items-center gap-3">
                <Car size={24} className="text-blue-400" />
                <div>
                  <p className="text-white text-sm font-bold">IN VEHICLE</p>
                  <p className="text-gray-400 text-xs">Press E to exit</p>
                </div>
              </div>
            </div>
          )}

          {/* Mission Info */}
          {currentMission && (
            <div className="absolute top-4 right-4 max-w-sm">
              <div className="bg-black/70 px-6 py-4 rounded backdrop-blur-sm border border-purple-900/50">
                <div className="flex items-start gap-3">
                  <Target className="text-purple-400 mt-1" size={20} />
                  <div className="flex-1">
                    <p className="text-purple-400 text-xs font-bold mb-1">CURRENT MISSION</p>
                    <p className="text-white text-sm font-bold mb-2">{currentMission}</p>
                    <div className="bg-purple-900/30 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-purple-600 to-purple-400 h-full transition-all"
                        style={{ width: `${missionProgress}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Crosshair */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="relative w-8 h-8">
              <div className="absolute top-0 left-1/2 w-0.5 h-2 bg-white/70 -translate-x-1/2" />
              <div className="absolute bottom-0 left-1/2 w-0.5 h-2 bg-white/70 -translate-x-1/2" />
              <div className="absolute left-0 top-1/2 w-2 h-0.5 bg-white/70 -translate-y-1/2" />
              <div className="absolute right-0 top-1/2 w-2 h-0.5 bg-white/70 -translate-y-1/2" />
            </div>
          </div>

          {/* Mini watermark */}
          <div className="absolute bottom-4 right-4 bg-black/50 px-3 py-1 rounded backdrop-blur-sm">
            <p className="text-white/50 text-xs">Toronto Underground v1.0</p>
          </div>
        </>
      )}
    </div>
  );
}