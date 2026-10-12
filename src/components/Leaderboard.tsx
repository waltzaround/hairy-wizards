import React from 'react';

interface LeaderboardEntry {
  id: string;
  username: string;
  kills: number;
  isAlive: boolean;
}

interface LeaderboardProps {
  leaderboard: LeaderboardEntry[];
  currentPlayerId?: string;
}

export function Leaderboard({ leaderboard, currentPlayerId }: LeaderboardProps) {
  if (leaderboard.length === 0) {
    return null;
  }

  return (
    <div className="absolute bottom-4 right-4 bg-black/70 backdrop-blur-sm rounded-lg p-4 text-white min-w-[250px]">
      <div className="flex items-center gap-2 mb-3">
        <div className="text-lg font-bold text-yellow-400">🏆</div>
        <h3 className="text-lg font-bold text-yellow-400">Leaderboard</h3>
      </div>
      
      <div className="space-y-2">
        {leaderboard.map((player, index) => (
          <div
            key={player.id}
            className={`flex items-center justify-between p-2 rounded ${
              player.id === currentPlayerId
                ? 'bg-blue-600/50 border border-blue-400'
                : 'bg-gray-800/50'
            } ${!player.isAlive ? 'opacity-60' : ''}`}
          >
            <div className="flex items-center gap-2">
              <div className="text-sm font-mono text-gray-400 w-6">
                #{index + 1}
              </div>
              <div className="flex items-center gap-1">
                {!player.isAlive && <span className="text-red-400">💀</span>}
                <span className={`font-medium ${
                  player.id === currentPlayerId ? 'text-blue-300' : 'text-white'
                }`}>
                  {player.username}
                </span>
              </div>
            </div>
            
            <div className="flex items-center gap-1">
              <span className="text-red-400">⚔️</span>
              <span className="font-bold text-yellow-300">{player.kills}</span>
            </div>
          </div>
        ))}
      </div>
      
      {leaderboard.length === 0 && (
        <div className="text-gray-400 text-sm text-center py-2">
          No kills yet...
        </div>
      )}
    </div>
  );
}

export default Leaderboard;