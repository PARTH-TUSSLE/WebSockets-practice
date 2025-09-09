import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {

  const [socket, setSocket] = useState();
  const inputRef = useRef(null);

  function sendMessage() {
    if( !socket ) return;
    //@ts-ignore
    const message = inputRef.current.value;
    socket.send(message);
  }

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:3000");
    setSocket(ws);

    ws.onmessage = ( ev ) => {
      alert(ev.data);
    }

  }, [])

  return (
    <>
      <div>
        <input ref={inputRef} type="text" placeholder="message" />
        <button onClick={sendMessage}>Send</button>
      </div>
    </>
  );
}

export default App;
