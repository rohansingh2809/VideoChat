export let localStream=null;

export const initMedia=async()=>{
    try {
        localStream= await navigator.mediaDevices.getUserMedia({
            video:true,
            audio:true,
        });
        return localStream;

    } catch (error) {
        console.error("Error accessing media devices",error);
        throw error;
        
    }
};


// const iceServers = {
//   iceServers: [
//     { urls: "stun:stun.l.google.com:19302" },
//   ],
// };

// export const createPeerConnection = (socketId, onTrackCallback) => {
//   const pc = new RTCPeerConnection(iceServers);

//   // Add local tracks
//   localStream.getTracks().forEach(track => {
//     pc.addTrack(track, localStream);
//   });

//   // Receive remote tracks
//   pc.ontrack = (event) => {
//     onTrackCallback(socketId, event.streams[0]);
//   };

//   // ICE candidates
//   pc.onicecandidate = (event) => {
//     if (event.candidate) {
//       // Will send this via socket in next phase
//       console.log("New ICE candidate", event.candidate);
//     }
//   };

//   peers[socketId] = pc;
//   return pc;
// };