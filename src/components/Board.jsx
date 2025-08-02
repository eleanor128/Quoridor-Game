import { useState } from "react";
import { handleMove } from "./GameActionController";

const BOARD_SIZE = 7;

export default function QuoridorGame() {
    const [playerPositions, setPlayerPositions] = useState({
        p1: { x: 3, y: 0 },
        p2: { x: 3, y: 6 },
    });
    const [turn, setTurn] = useState("p1"); // 目前輪到誰
    const [walls, setWalls] = useState([]);
    const [pendingMove, setPendingMove] = useState(null); // 暫定移動格

    const isAdjacent = (from, to) => {
        const dx = Math.abs(from.x - to.x);
        const dy = Math.abs(from.y - to.y);
        return dx + dy === 1;
    };

    const isBlocked = (from, to) => {
        const dx = to.x - from.x;
        const dy = to.y - from.y;

        return walls.some((wall) => {
            if (dx === 1 && dy === 0) {
                return (
                    (wall.x === from.x && wall.y === from.y && wall.direction === "right") ||
                    (wall.x === to.x && wall.y === to.y && wall.direction === "left")
                );
            }
            if (dx === -1 && dy === 0) {
                return (
                    (wall.x === from.x && wall.y === from.y && wall.direction === "left") ||
                    (wall.x === to.x && wall.y === to.y && wall.direction === "right")
                );
            }
            if (dx === 0 && dy === 1) {
                return (
                    (wall.x === from.x && wall.y === from.y && wall.direction === "bottom") ||
                    (wall.x === to.x && wall.y === to.y && wall.direction === "top")
                );
            }
            if (dx === 0 && dy === -1) {
                return (
                    (wall.x === from.x && wall.y === from.y && wall.direction === "top") ||
                    (wall.x === to.x && wall.y === to.y && wall.direction === "bottom")
                );
            }
            return false;
        });
    };

    const handleCellClick = (x, y) => {
        const currentPlayer = playerPositions[turn];
        const otherPlayer = turn === "p1" ? playerPositions.p2 : playerPositions.p1;

        const dx = Math.abs(currentPlayer.x - x);
        const dy = Math.abs(currentPlayer.y - y);
        const isAdjacent = dx + dy === 1;
        const isOccupied = otherPlayer.x === x && otherPlayer.y === y;

        if (!isAdjacent || isOccupied || isBlocked(currentPlayer, { x, y })) return;

        setPendingMove({ x, y });
    };

    const confirmMoveWithWall = (direction) => {
        const result = handleMove(pendingMove, turn, playerPositions, walls, direction);
        if (!result) return;

        setPlayerPositions(result.newPositions);
        setWalls(result.updatedWalls);
        setTurn(result.nextTurn);
        setPendingMove(null);
    };

    const renderCell = (x, y) => {
        const currentPlayer = playerPositions[turn];
        const otherPlayer = turn === "p1" ? playerPositions.p2 : playerPositions.p1;

        const isHighlight =
            isAdjacent(currentPlayer, { x, y }) &&
            !(otherPlayer.x === x && otherPlayer.y === y) &&
            !isBlocked(currentPlayer, { x, y });

        return (
            <div
                key={`cell-${x}-${y}`}
                onClick={() => handleCellClick(x, y)}
                className={`w-10 h-10 border border-gray-300 flex items-center justify-center cursor-pointer ${isHighlight ? "bg-yellow-200 hover:bg-yellow-300" : "bg-white hover:bg-gray-100"}`}
            />
        );
    };

    const renderBoard = () => {
        return (
            <div className="relative w-[280px] h-[280px]">
                {/* 棋盤格 */}
                <div className="grid grid-cols-7 gap-0 w-full h-full absolute top-0 left-0">
                    {[...Array(BOARD_SIZE)].map((_, y) =>
                        [...Array(BOARD_SIZE)].map((_, x) => renderCell(x, y))
                    )}
                </div>

                {/* 棋子區 */}
                <div
                    className="w-4 h-4 rounded-full bg-blue-600 absolute transition-all duration-300"
                    style={{
                        top: `${playerPositions.p1.y * 40 + 12}px`,
                        left: `${playerPositions.p1.x * 40 + 12}px`,
                    }}
                />
                <div
                    className="w-4 h-4 rounded-full bg-red-600 absolute transition-all duration-300"
                    style={{
                        top: `${playerPositions.p2.y * 40 + 12}px`,
                        left: `${playerPositions.p2.x * 40 + 12}px`,
                    }}
                />

                {/* 牆壁區 */}
                {walls.map((wall, index) => {
                    const baseLeft = wall.x * 40;
                    const baseTop = wall.y * 40;

                    let style = {};
                    if (wall.direction === "top") {
                        style = {
                            left: `${baseLeft}px`,
                            top: `${baseTop - 2}px`,
                            width: "40px",
                            height: "4px",
                        };
                    } else if (wall.direction === "bottom") {
                        style = {
                            left: `${baseLeft}px`,
                            top: `${baseTop + 38}px`,
                            width: "40px",
                            height: "4px",
                        };
                    } else if (wall.direction === "left") {
                        style = {
                            left: `${baseLeft - 2}px`,
                            top: `${baseTop}px`,
                            width: "4px",
                            height: "40px",
                        };
                    } else if (wall.direction === "right") {
                        style = {
                            left: `${baseLeft + 38}px`,
                            top: `${baseTop}px`,
                            width: "4px",
                            height: "40px",
                        };
                    }

                    const color = wall.owner === "p1" ? "bg-blue-600" : "bg-red-600";

                    return (
                        <div
                            key={index}
                            className={`absolute rounded-sm transition-all duration-300 ${color}`}
                            style={style}
                        />
                    );
                })}
            </div>
        );
    };

    return (
        <div className="p-4">
            <h1 className="text-xl font-bold mb-2">Quoridor Game (React Prototype)</h1>
            <p className="mb-4">Current Turn: {turn.toUpperCase()}</p>
            {renderBoard()}

            {pendingMove && (
                <div className="mt-4 space-x-2">
                    <p className="mb-2 font-semibold text-gray-700">
                        請選擇要在 [{pendingMove.x}, {pendingMove.y}] 蓋牆的方向：
                    </p>
                    {["top", "bottom", "left", "right"].map((dir) => (
                        <button
                            key={dir}
                            onClick={() => confirmMoveWithWall(dir)}
                            className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700"
                        >
                            {dir}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
