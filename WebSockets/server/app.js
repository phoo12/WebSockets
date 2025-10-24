const http = require("http");

const httpServer = http.createServer((req, res) => {
  res.writeHead(200, {
    "access-control-allow-origin": "*",
  });
  res.end(`Don't want http rubbish`);
});

httpServer.listen(8081, () => {
  console.log("The http server is listening on port 8081");
});
