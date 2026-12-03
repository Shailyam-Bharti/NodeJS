const http = require("http");

const server = http.createServer((req, res) => {
  console.log(req);
});

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`Server running on address http://localhost:${PORT}`);
});

// const http = require('http');

// function requestListner(req, res){
//   console.log(req);
// }

// http.createServer(requestListner);
