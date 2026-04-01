const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 8080 });

const controllers = new Set();
let playerIdCounter = 1;
const playerMap = new Map(); // Map van ws naar playerId

wss.on('connection', ws => {
  console.log('Client connected');

  ws.on('message', message => {
    console.log(`Received: ${message}`);
    if (message === 'controller_connected') {
      // Assign a player ID to this controller
      const playerId = playerIdCounter++;
      playerMap.set(ws, playerId);
      controllers.add(ws);
      
      // Stuur naar alle clients (inclusief game) dat player joined
      wss.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(`player_${playerId}_joined`);
        }
      });
    } else {
      // Andere berichten doorsturen
      wss.clients.forEach(client => {
        if (client !== ws && client.readyState === WebSocket.OPEN) {
          client.send(`Server: ${message}`);
        }
      });
    }
  });

  ws.on('close', () => {
    console.log('Client disconnected');
    if (controllers.has(ws)) {
      const playerId = playerMap.get(ws);
      controllers.delete(ws);
      playerMap.delete(ws);
      
      // Stuur naar alle clients dat player left
      wss.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(`player_${playerId}_left`);
        }
      });
    }
  });
});

console.log('WebSocket server started on port 8080');