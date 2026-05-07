import http from "node:http";
import { server as wisp } from "@mercuryworkshop/wisp-js";

const server = http.createServer();

server.on("upgrade", (req, socket, head) => {
    wisp.routeRequest(req, socket, head);
});

server.listen(3000, () => {
    System.out.println("Wisp server listening on port 3000");
});
