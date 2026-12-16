import express from "express";
import cors from "cors";
import { createServer } from "node:http";
import { Server } from "socket.io";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const httpServer = createServer(app);

const PORT = process.env.PORT;

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,

}));

app.use(express.json());

const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:1573",
    credentials: true,
  },
});

//health check
app.get("/api/health", (_req, res) => {
  res.json({
    status: "healthy",
    message: "Project management api is running"
  })
})


// Socket connection
io.on("connection", (socket) => {
    console.log(`User connected: ${socket.id}`);

    socket.on("disconnect", () => {
        console.log(`User disconnected: ${socket.id}`);
    });
});

httpServer.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
