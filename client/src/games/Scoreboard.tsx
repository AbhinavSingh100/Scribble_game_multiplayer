import React from 'react'

interface Player {
    name: string;
    score: number;
}

// Dummy data, this would likely come from props or state management
const players: Player[] = [
    { name: 'Alice', score: 120 },
    { name: 'Bob', score: 95 },
    { name: 'Charlie', score: 150 },
    { name: 'David', score: 80 },
];


const Scoreboard = () => {
    const sortedPlayers = [...players].sort((a, b) => b.score - a.score);

  return (
    <div className="w-[80%] h-full p-4 border rounded-lg shadow-md bg-gray-50">
        <h2 className="text-2xl font-bold mb-4 text-center">Score</h2>
        <ul className="space-y-2">
            {sortedPlayers.map((player, index) => (
                <li key={index} className="flex justify-between items-center p-2 bg-white rounded shadow">
                    <span className="font-semibold">{player.name}</span>
                    <span className="font-bold text-blue-600">{player.score}</span>
                </li>
            ))}
        </ul>
    </div>
  )
}

export default Scoreboard