export type Message = {
  text: string;
  type: "success" | "error";
};

type MessageBoxProps = {
  message: Message | null;
};

export default function MessageBox({ message }: MessageBoxProps) {
  if (!message) {
    return <div className="message message-empty">Click Take to register a course.</div>;
  }

  return (
    <div className={message.type === "success" ? "message message-success" : "message message-error"}>
      {message.text}
    </div>
  );
}
