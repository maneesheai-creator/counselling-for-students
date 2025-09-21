import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const characters = [
  {
    id: "meera",
    name: "Dr. Meera",
    role: "Psychologist",
    avatar: "https://i.pravatar.cc/150?img=47",
    messages: [
      "Hi, I’m Dr. Meera. I’m here to help you talk through stress and anxiety.",
      "It's okay to feel overwhelmed. Let's break things into small steps.",
      "You're not alone. We'll build a plan together to feel better."
    ]
  },
  {
    id: "arjun",
    name: "Prof. Arjun",
    role: "Academic Mentor",
    avatar: "https://i.pravatar.cc/150?img=12",
    messages: [
      "I noticed your grades slipping, but we can fix this!",
      "Try setting a 30-min study routine daily — small habits work wonders.",
      "I will connect you to a study group to keep you motivated."
    ]
  },
  {
    id: "rao",
    name: "Mr. Rao",
    role: "Financial Advisor",
    avatar: "https://i.pravatar.cc/150?img=33",
    messages: [
      "Are financial worries affecting your studies?",
      "Let's explore scholarship or installment options.",
      "I’ll help you apply for assistance right away."
    ]
  },
  {
    id: "kavya",
    name: "Ms. Kavya",
    role: "Career Guide",
    avatar: "https://i.pravatar.cc/150?img=20",
    messages: [
      "Remember why you started — your career goals are still within reach.",
      "Let's identify your strengths and align them with future opportunities.",
      "Stay focused, and we will help you get internship or mentorship support."
    ]
  }
];

export default function CounsellingChat() {
  const [selected, setSelected] = useState(null);
  const [step, setStep] = useState(0);
  const [muted, setMuted] = useState(false);

  function speak(text) {
    if (window.speechSynthesis && !muted) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-US";
      window.speechSynthesis.speak(utter);
    }
  }

  useEffect(() => {
    if (selected) speak(selected.messages[step]);
  }, [selected, step, muted]);

  function nextMessage() {
    if (step < selected.messages.length - 1) setStep((prev) => prev + 1);
  }

  function replay() {
    if (selected) speak(selected.messages[step]);
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-lg p-6 rounded-2xl shadow-xl">
        {!selected ? (
          <div>
            <h2 className="text-xl font-bold mb-4">Choose Your Counsellor</h2>
            <div className="grid grid-cols-2 gap-4">
              {characters.map((c) => (
                <motion.div
                  key={c.id}
                  className="p-4 border rounded-xl hover:shadow cursor-pointer flex flex-col items-center"
                  whileHover={{ scale: 1.05 }}
                  onClick={() => {
                    setSelected(c);
                    setStep(0);
                  }}
                >
                  <img src={c.avatar} className="w-16 h-16 rounded-full mb-2" />
                  <p className="font-semibold">{c.name}</p>
                  <p className="text-sm text-gray-500">{c.role}</p>
                </motion.div>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <img src={selected.avatar} className="w-12 h-12 rounded-full" />
                <div>
                  <p className="font-bold">{selected.name}</p>
                  <p className="text-sm text-gray-500">{selected.role}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={replay}
                  className="text-sm px-2 py-1 border rounded"
                >
                  🔊 Replay
                </button>
                <button
                  onClick={() => setMuted(!muted)}
                  className="text-sm px-2 py-1 border rounded"
                >
                  {muted ? "Unmute" : "Mute"}
                </button>
              </div>
            </div>

            <motion.div
              key={step}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-indigo-100 p-4 rounded-xl mb-4"
            >
              {selected.messages[step]}
            </motion.div>

            <div className="flex justify-between">
              <button
                className="px-3 py-2 rounded border"
                onClick={() => setSelected(null)}
              >
                Choose Again
              </button>
              {step < selected.messages.length - 1 ? (
                <button
                  className="px-4 py-2 bg-indigo-600 text-white rounded"
                  onClick={nextMessage}
                >
                  Next
                </button>
              ) : (
                <button
                  className="px-4 py-2 bg-green-600 text-white rounded"
                  onClick={() => alert("Counselling Complete")}
                >
                  Done
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
