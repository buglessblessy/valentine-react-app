export default function MailBox({ onOpen }) {
  return (
    <div className="mailbox">
      <h1>💌 You've Got Mail 💌</h1>
      <button className="open-btn" onClick={onOpen}>
        Click to open my darling 💖
      </button>
    </div>
  );
}
