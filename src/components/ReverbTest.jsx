import { useEffect } from "react";
import echo from "../lib/echo";

export default function ReverbTest() {
  useEffect(() => {
    const channel = echo.private("instagram.conversation.1");

    channel.subscribed(() => {
      console.log("Reverb: subscribed successfully");
    });

    channel.error((error) => {
      console.error("Reverb: channel authorization failed", error);
    });

    channel.listen(".message.status.updated", (event) => {
      console.log("Message status updated:", event);
    });

    return () => {
      echo.leave("instagram.conversation.1");
    };
  }, []);

  return null;
}
