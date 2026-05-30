import { useState } from "react";
import { MessageItem } from "./components/MessageItem";
export type MessageStatus = "sending" | "sent" | "delivered" | "read" | "error";
function App() {
  const [messages, setMessages] = useState<
    { id: string; text: string; status: MessageStatus }[]
  >([]);
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = () => {
    const newMessage = {
      id: String(Date.now()),
      text: inputValue,
      status: "sending" as const,
    };

    setMessages(messages.concat(newMessage));
    setTimeout(() => {
      setMessages((prevMessage) =>
        prevMessage.map((msg) => {
          if (msg.id === newMessage.id) {
            return { ...msg, status: Math.random() < 0.3 ? "error" : "sent" };
          } else {
            return msg;
          }
        }),
      );
    }, 1500);
    setInputValue("");
  };
  return (
    <div className="App">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={handleSubmit}>...</button>
      {messages.map((item) => (
        <div key={item.id}>{item.status}</div>
      ))}
      {messages.map((item) => (
        <MessageItem key={item.id} message={item} />
      ))}
    </div>
  );
}

export default App;
