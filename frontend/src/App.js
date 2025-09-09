import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import "./App.css";
function App() {
    const [socket, setSocket] = useState();
    function sendMessage() {
        if (!socket)
            return;
        //@ts-ignore
        socket.send("ping");
    }
    useEffect(() => {
        const ws = new WebSocket("ws://localhost:3000");
        setSocket(ws);
        ws.onmessage = (ev) => {
            alert(ev.data);
        };
    }, []);
    return (_jsx(_Fragment, { children: _jsxs("div", { children: [_jsx("input", { type: "text", placeholder: "message" }), _jsx("button", { onClick: sendMessage, children: "Send" })] }) }));
}
export default App;
//# sourceMappingURL=App.js.map