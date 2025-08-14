"use client";

import { Send } from "lucide-react";
import { use, useEffect, useRef, useState } from "react";
import Header from "./components/Header";
import { ShineBorder } from "@/components/magicui/shine-border";
import { TypingAnimation } from "@/components/magicui/typing-animation";
import { Skeleton } from "@/components/ui/skeleton";
import { BorderBeam } from "@/components/magicui/border-beam";
import { RippleButton } from "@/components/magicui/ripple-button";
import { ShimmerButton } from "@/components/magicui/shimmer-button";

export default function Home() {
  const [message, setMessage] = useState([]);
  const [selectedPersona, setSelectedPersona] = useState("Hitesh");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [message, loading]);

  const personas = {
    Hitesh: {
      name: "Hitesh Chaudhary",
      desc: "Teacher and Youtuber ",
    },
    Piyush: {
      name: "Piyush Garg",
      desc: "Software Engineer and Teacher",
    },
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    setLoading(true);

    const newMsg = { role: "user", content: input, persona: selectedPersona };
    setMessage((prev) => [...prev, newMsg]);
    setInput("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ persona: selectedPersona, input }),
      });

      const data = await res.json();

      setMessage((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply,
          persona: selectedPersona,
        },
      ]);
    } catch (error) {
      setMessage((prev) => [
        ...prev,
        { role: "assistant", content: "Error: " + error.message },
      ]);
    }

    setLoading(false);
  };

  return (
    <div className="bg-black h-fit w-full">
      <div className="min-h-screen bg-black text-white max-w-3xl mx-auto space-y-4">
        <Header />
        {/* Persona Selector */}
        <div className="flex item-center justify-center gap-5">
          {Object.entries(personas).map(([key, p]) => (
            <button
              key={key}
              onClick={() => {
                setSelectedPersona(key);
                setMessage([]);
              }}
              className={`px-4 py-2 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 ${
                selectedPersona === key
                  ? "bg-gradient-to-r from-[#0f2027] via-[#203a43] to-[#2c5364] text-white shadow-[0_0_15px_#38bdf8,0_0_30px_#38bdf8]"
                  : "bg-gradient-to-r from-gray-800 via-gray-900 to-black text-gray-200 hover:shadow-[0_0_15px_#00eaff,0_0_30px_#00eaff]"
              }`}
            >
              <div className="font-semibold">{p.name}</div>
              <div className="text-xs ">{p.desc}</div>
            </button>
          ))}
        </div>{" "}
        <div className="border rounded-lg p-4 h-96 overflow-y-auto shadow scrollbar-hidden ">
          {message.length === 0 ? (
            <p className="text-gray-400 text-center">No messages yet...</p>
          ) : (
            <>
              {message.map((msg, idx) => (
                <div
                  key={idx}
                  className={`mb-3 ${
                    msg.role === "user" ? "text-right" : "text-left"
                  }`}
                >
                  <div
                    className={`inline-block px-4 py-3 rounded-2xl shadow-md transition-all duration-300 ${
                      msg.role === "user"
                        ? "bg-gradient-to-r from-[#0f2027] via-[#203a43] to-[#2c5364] text-white shadow-[0_0_10px_#38bdf8]"
                        : "bg-gradient-to-r from-gray-700 via-gray-800 to-gray-900 text-gray-100 shadow-[0_0_10px_#555]"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {/* Typing animation when loading */}
              {loading && (
                <div className="text-left">
                  <div className="inline-block ">
                    <Skeleton>Typing...</Skeleton>
                  </div>
                </div>
              )}
            </>
          )}
          <div ref={messagesEndRef} />
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            placeholder="Type your message..."
            className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring focus:border-blue-400"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <ShimmerButton className="shadow-2xl">
            <span className="whitespace-pre-wrap text-center text-sm font-medium leading-none tracking-tight text-white dark:from-white dark:to-slate-900/10 lg:text-lg">
              <Send size={20} />
            </span>
          </ShimmerButton>
        </form>
      </div>
    </div>
  );
}
