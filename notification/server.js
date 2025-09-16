const WebSocket = require("ws");

const wss = new WebSocket.Server({port:8080});

//console.log('WebSocket server started on ws://localhost:8080');

function broadcast(message){
wss.clients.forEach(function each(client){
    if(client.readyState === WebSocket.OPEN)
    {
       client.send(message);
    }
});
// console.log('Broadcasted message:', message);
}

wss.on('connection',function connection(ws){
 console.log("client connected???");

  ws.on('message', function incoming(message) {
    const receivedMessage = message.toString();
    // console.log('Received message from client: %s', receivedMessage);

    broadcast(receivedMessage);
   if (ws.readyState === WebSocket.OPEN) {
       ws.send(JSON.stringify({ status: 'success', message: 'Notification sent successfully!' }));
      //  console.log('Sent confirmation to sender.');
     }
   });
 
  
   ws.on('close', () => {
    //  console.log('Client disconnected');
   });
 
  
   ws.on('error', (error) => {
    //  console.error('WebSocket error:', error);
   });
 });
 
