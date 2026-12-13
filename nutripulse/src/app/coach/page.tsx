"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { Brain, Send } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { PageShell } from "@/components/PageShell";

type ChatMessage = {
  id: number;
  role: "ai" | "user";
  content: string;
};

const INITIAL_MESSAGE: ChatMessage = {
  id: 1,
  role: "ai",
  content:
    "Welcome to your nutrition direct line. Tell me what you plan to eat and I will help you turn it into a practical macro decision.",
};

export default function CoachPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nextIdRef = useRef(2);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, isTyping]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleSend = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = input.trim();
    if (!message || isTyping) return;

    setMessages((current) => [
      ...current,
      { id: nextIdRef.current++, role: "user", content: message },
    ]);
    setInput("");
    setIsTyping(true);

    timeoutRef.current = setTimeout(() => {
      const normalized = message.toLowerCase();
      let reply =
        "Track the serving size and pair the meal with water, fiber, and a protein source you enjoy.";

      if (normalized.includes("pizza")) {
        reply =
        "For pizza, start with a normal serving, add a protein-rich side or side salad, and keep the rest of the meal balanced.";
      } else if (normalized.includes("protein")) {
        reply =
        "Aim to spread protein across the day. A useful target for many adults is roughly 20–35g per meal, adjusted for your needs.";
      } else if (normalized.includes("breakfast")) {
        reply =
        "Build breakfast around protein, high-fiber carbohydrates, and a source of healthy fat to stay satisfied.";
      }

      setIsTyping(false);
      setMessages((current) => [
        ...current,
        { id: nextIdRef.current++, role: "ai", content: reply },
      ]);
    }, 900);
  };

  return (
    <PageShell>
      <AppHeader eyebrow="AI nutrition coach" title="Gemini Direct Link" backLabel="Back" />

      <section className="coach-panel" aria-label="Nutrition coach chat">
        <div className="coach-status">
          <Brain aria-hidden="true" size={24} />
          <span>Coach online</span>
        </div>

        <div className="chat-scroll" role="log" aria-live="polite" aria-relevant="additions">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`chat-row ${message.role === "user" ? "chat-row-user" : "chat-row-ai"}`}
            >
              <div className="chat-bubble">
                <span className="chat-role">{message.role === "user" ? "You" : "Coach"}</span>
                <p>{message.content}</p>
              </div>
            </div>
          ))}

          {isTyping ? (
            <div className="chat-row chat-row-ai">
              <div className="chat-bubble typing-bubble" aria-label="Coach is typing">
                <span />
                <span />
                <span />
              </div>
            </div>
          ) : null}
          <div ref={endRef} />
        </div>

        <form onSubmit={handleSend} className="chat-form">
          <label htmlFor="coach-message">Message the coach</label>
          <div className="chat-input-row">
            <input
              id="coach-message"
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              disabled={isTyping}
              placeholder="Ask about a meal or macro goal..."
              maxLength={500}
            />
            <button
              type="submit"
              disabled={isTyping || !input.trim()}
              aria-label="Send message"
              className="send-button"
            >
              <Send aria-hidden="true" size={22} />
            </button>
          </div>
        </form>
      </section>
    </PageShell>
  );
}
