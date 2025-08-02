export function handleMove(target, turn, playerPositions, walls, selectedWallDirection) {
    const currentPlayer = playerPositions[turn];
    const otherPlayer = turn === "p1" ? playerPositions.p2 : playerPositions.p1;

    const dx = Math.abs(currentPlayer.x - target.x);
    const dy = Math.abs(currentPlayer.y - target.y);
    const isAdjacent = dx + dy === 1;
    const isOccupied = otherPlayer.x === target.x && otherPlayer.y === target.y;

    if (!isAdjacent || isOccupied || !selectedWallDirection) return null;

    const newPositions = {
        ...playerPositions,
        [turn]: { x: target.x, y: target.y },
    };

    const wall = {
        x: target.x,
        y: target.y,
        direction: selectedWallDirection,
        owner: turn,
    };

    const updatedWalls = [...walls, wall];

    const nextTurn = turn === "p1" ? "p2" : "p1";

    return {
        newPositions,
        updatedWalls,
        nextTurn,
    };
}
