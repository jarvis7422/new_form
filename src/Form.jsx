import { useState } from "react";

export default function Form() {
 const [text, setText] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        sendMessage(text);
        setText("");
      }}
    >
      <textarea
        placeholder="Message"
        value={text}
        onChange={(e) => (setText(e.target.value))}
      />
      <button type="submit">Send</button>
    </form>
  );
}

function sendMessage(text) {
  console.log("Sending message:", text);
}
