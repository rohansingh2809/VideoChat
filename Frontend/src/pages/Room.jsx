import { useEffect,useRef } from "react";
import { initMedia } from "../webRtc/peer";

const Room=()=>{
    const localVideoRef=useRef(null);

    useEffect(()=>{
        const startMedia=async()=>{
            const stream = await initMedia();
            if(localVideoRef.current){
                localVideoRef.current.srcObject=stream;
            }
        };
        startMedia();
    },[]);
    return (
        <div>
            <h2>Video chat Room</h2>
            <video
            ref={localVideoRef}
            autoPlay
            muted
            playsInline
            style={{width:"full",border:"1px solid white"}}
            />
        </div>
    );
};

export default Room;