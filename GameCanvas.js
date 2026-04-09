const LEVEL_DATA = {
    1: {
        start: { x: 1, y: 3, dir: 0 },
        target: { x: 4, y: 1 },
        path: [{x:1, y:3}, {x:2, y:3}, {x:3, y:3}, {x:3, y:2}, {x:3, y:1}, {x:4, y:1}]
    },
    2: {
        start: { x: 1, y: 1, dir: 1 },
        target: { x: 6, y: 4 },
        path: [{x:1, y:1}, {x:1, y:2}, {x:1, y:3}, {x:1, y:4}, {x:2, y:4}, {x:3, y:4}, {x:4, y:4}, {x:5, y:4}, {x:6, y:4}]
    },
    3: {
        start: { x: 1, y: 4, dir: 0 },
        target: { x: 4, y: 2 },
        path: [{x:1, y:4}, {x:2, y:4}, {x:2, y:3}, {x:3, y:3}, {x:3, y:2}, {x:4, y:2}]
    },
    4: {
        start: { x: 5, y: 1, dir: 2 },
        target: { x: 5, y: 3 },
        path: [{x:5, y:1}, {x:4, y:1}, {x:3, y:1}, {x:2, y:1}, {x:2, y:2}, {x:2, y:3}, {x:3, y:3}, {x:4, y:3}, {x:5, y:3}]
    },
    5: {
        start: { x: 2, y: 5, dir: 3 },
        target: { x: 4, y: 3 },
        path: [{x:2, y:5}, {x:2, y:4}, {x:2, y:3}, {x:2, y:2}, {x:2, y:1}, {x:3, y:1}, {x:4, y:1}, {x:5, y:1}, {x:6, y:1}, {x:6, y:2}, {x:6, y:3}, {x:5, y:3}, {x:4, y:3}]
    }
};

const { useEffect, useRef, useState } = React;const GameCanvas = ({ level, code, runTrigger }) => {
    const canvasRef = useRef(null);
    const [monkeyState, setMonkeyState] = useState({ x: 1, y: 3, dir: 0 }); // 0: right, 1: down, 2: left, 3: up
    const [isWin, setIsWin] = useState(false);

    useEffect(() => {
        const config = LEVEL_DATA[level] || LEVEL_DATA[1];
        setMonkeyState({ x: config.start.x, y: config.start.y, dir: config.start.dir });
        setIsWin(false);
    }, [level]);

    useEffect(() => {
        if (runTrigger === 0) return;

        const commands = code.split('\n')
            .map(line => line.trim().replace(';', ''))
            .filter(line => line && !line.startsWith('//'));

        const config = LEVEL_DATA[level] || LEVEL_DATA[1];
        let currentX = config.start.x;
        let currentY = config.start.y;
        let currentDir = config.start.dir;

        setMonkeyState({ x: currentX, y: currentY, dir: currentDir });
        setIsWin(false);

        const delay = (ms) => new Promise(res => setTimeout(res, ms));

        const execute = async () => {
            for (let cmd of commands) {
                await delay(500);
                if (cmd === 'moveForward()') {
                    if (currentDir === 0) currentX += 1;
                    else if (currentDir === 1) currentY += 1;
                    else if (currentDir === 2) currentX -= 1;
                    else if (currentDir === 3) currentY -= 1;
                } else if (cmd === 'turnRight()') {
                    currentDir = (currentDir + 1) % 4;
                } else if (cmd === 'turnLeft()') {
                    currentDir = (currentDir + 3) % 4;
                }
                setMonkeyState({ x: currentX, y: currentY, dir: currentDir });
                
                if (currentX === config.target.x && currentY === config.target.y) {
                    setIsWin(true);
                    return;
                }
            }
        };

        execute();
    }, [runTrigger]);
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw map background
        ctx.fillStyle = '#bae6fd'; // sky-200
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw grid
        ctx.strokeStyle = '#7dd3fc'; // sky-300
        ctx.lineWidth = 2;
        const gridSize = 60;

        for (let i = 0; i <= canvas.width; i += gridSize) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i, canvas.height);
            ctx.stroke();
        }
        for (let i = 0; i <= canvas.height; i += gridSize) {
            ctx.beginPath();
            ctx.moveTo(0, i);
            ctx.lineTo(canvas.width, i);
            ctx.stroke();
        }

        // Draw path
        ctx.fillStyle = '#4ade80'; // grass-green
        const config = LEVEL_DATA[level] || LEVEL_DATA[1];
        const pathBlocks = config.path;

        pathBlocks.forEach(block => {
            ctx.fillRect(block.x * gridSize + 1, block.y * gridSize + 1, gridSize - 2, gridSize - 2);
        });

        // Draw Monkey (Using monkeyState)
        ctx.fillStyle = '#8B4513';
        ctx.beginPath();
        const monkeyX = monkeyState.x * gridSize + gridSize / 2;
        const monkeyY = monkeyState.y * gridSize + gridSize / 2;
        ctx.arc(monkeyX, monkeyY, 20, 0, Math.PI * 2);
        ctx.fill();

        // Monkey Face (direction based)
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        
        let faceOffsetX = 0, faceOffsetY = 0;
        if (monkeyState.dir === 0) faceOffsetX = 4;
        else if (monkeyState.dir === 1) faceOffsetY = 4;
        else if (monkeyState.dir === 2) faceOffsetX = -4;
        else if (monkeyState.dir === 3) faceOffsetY = -4;

        ctx.arc(monkeyX + faceOffsetX, monkeyY + faceOffsetY, 12, 0, Math.PI * 2);
        ctx.fill();

        // Draw Banana (Target)
        if (!isWin) {
            ctx.fillStyle = '#facc15';
            const bananaX = config.target.x * gridSize + gridSize / 2;
            const bananaY = config.target.y * gridSize + gridSize / 2;
            ctx.beginPath();
            ctx.arc(bananaX, bananaY, 15, 0, Math.PI * 2);
            ctx.fill();
        } else {
            ctx.fillStyle = '#16a34a';
            ctx.font = '900 40px sans-serif';
            ctx.textAlign = 'center';
            // adding black stroke for better vis
            ctx.strokeStyle = '#000';
            ctx.lineWidth = 4;
            ctx.strokeText("KAMU MENANG! 🍌", canvas.width / 2, canvas.height / 2);
            ctx.fillText("KAMU MENANG! 🍌", canvas.width / 2, canvas.height / 2);
        }

    }, [level, monkeyState, isWin]);

    return (
        <div className="w-full h-full relative bg-sky-200">
            <canvas
                ref={canvasRef}
                width={600}
                height={500}
                className="w-full h-full object-cover"
            />

            {/* Floating UI within Canvas */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                <div className="bg-slate-900/80 backdrop-blur text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    Canvas HTML5 Aktif
                </div>
            </div>
        </div>
    );
};

