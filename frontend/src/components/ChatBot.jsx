import { useState } from "react";
import axios from "axios";

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState([]);

  const send = async () => {
    const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/chat`, {
      message: msg,
    });

    setChat([...chat, { user: msg }, { bot: res.data.reply }]);
    setMsg("");
  };

  return (
    <>
      <button onClick={() => setOpen(!open)} className="fixed bottom-5 right-5 bg-blue-600 text-white p-3 rounded-full">
        🤖
      </button>

      {open && (
        <div className="fixed bottom-20 right-5 bg-white p-3 w-72 shadow">
          {chat.map((c, i) => (
            <p key={i}>{c.user || c.bot}</p>
          ))}

          <input value={msg} onChange={(e) => setMsg(e.target.value)} />
          <button onClick={send}>Send</button>
        </div>
      )}
    </>
  );
}