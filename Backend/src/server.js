
const http = require("http");
const { Server } = require("socket.io");
const app = require('./app.js');
const dotenv = require("dotenv");
const mongoose = require('mongoose');



dotenv.config();

const server = http.createServer(app);
/* ================= SOCKET.IO SETUP ================= */
const io = new Server(server, {
    cors: {
        origin: "*"
    },
});
/* =================================================== */
io.on('connection', (socket) => {
    console.log("User Connected: ", socket.id);

    socket.on("disconnect", () => {
        console.log("User disconnected", socket.id);
    });

    socket.on("join-room", ({ roomId, userId }) => {
        socket.join(roomId);

        console.log(`User ${userId} joined room ${roomId}`);

        socket.to(roomId).emit("user-joined", {
            socketId: socket.id,
            userId,
        });
    });

    socket.on('leave-room', ({ roomId, userId }) => {
        socket.leave(roomId);

        socket.to(roomId).emit('user-left', {
            socketId: socket.id,
            userId,
        });
    });

    socket.on("offer", ({ roomId, offer }) => {
        socket.to(roomId).emit('offer', {
            offer,
            socketId: socket.id
        });
    });

    socket.on("answer", ({  roomId,answer, to }) => {
        socket.to(to).emit("answer", {
            answer,
            socketId: socket.id
        });
    });
    //Ice-candidate Event Interactive Connectivity Establishment {A possible network address/path that another peer can use to connect to you.}
    socket.on("ice-candidate", ({ roomId, candidate, to }) => {
        socket.to(to).emit("ice-candidate", {
            candidate,
            socketId: socket.id
        });
    });



});



/* ================= DB + SERVER ================= */
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected");
        server.listen(5000, () => {
            console.log(`Server is running on 5000`);
        });
    })
    .catch((err) => {
        console.error('MongoDB Connection failed', err);
    });

