import { MessageStatus } from "../App";

export type Message = {
  id: string;
  text: string;
  status: MessageStatus;
};
type MessageProps = {
  message: Message;
};
const STATUS_LABELS: Record<MessageStatus, string> = {
  sending: "Отправка...",
  sent: "Отправлено",
  delivered: "Доставлено",
  read: "Прочитано",
  error: "Ошибка доставки",
};
export const MessageItem = ({ message }: MessageProps) => {
  const isError = message.status === "error";
  return (
    <div>
      <p className="message-text">{message.text}</p>
      <strong
        className="message-status"
        aria-live={isError ? "assertive" : "polite"}
        role={isError ? "alert" : "status"}
      >
        {STATUS_LABELS[message.status] || message.status}
      </strong>
    </div>
  );
};
