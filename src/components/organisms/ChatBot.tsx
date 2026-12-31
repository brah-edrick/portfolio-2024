"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { Emoji } from "../typography/Emoji";
import { ChatFrame } from "../molecules/ChatFrame";
import { BotText } from "../atoms/BotText";
import { Prompt } from "../atoms/Prompt";
import { UserText } from "../atoms/UserText";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/portfolio";

let nextMessageId = 0;
const createMessageId = () => `msg-${++nextMessageId}`;

type ChatPrompt = {
  label: string;
  botResponse?: {
    botChat: React.ReactNode[];
    prompts?: ChatPrompt[];
  };
  href?: string;
};

interface ChatEntry {
  id: string;
  sender: "bot" | "user";
  content: React.ReactNode;
}

const SayHiPrompt: ChatPrompt = {
  label: "Just saying hi!",
  botResponse: {
    botChat: [
      <>
        Hey! Always stoked to meet folks across design and engineering.{" "}
        <Emoji label="wave">👋</Emoji>
      </>,
      "Drop me a note anytime. I'd love to hear what you're working on.",
    ],
    prompts: [
      { label: "Send an email ↗", href: SITE_CONFIG.email },
      { label: "LinkedIn ↗", href: SITE_CONFIG.socials.linkedin },
      { label: "Back to menu" },
    ],
  },
};

const GetInTouchPrompt: ChatPrompt = {
  label: "How can we get in touch?",
  botResponse: {
    botChat: ["Here are the easiest ways to connect:"],
    prompts: [
      { label: "Email ↗", href: SITE_CONFIG.email },
      { label: "LinkedIn ↗", href: SITE_CONFIG.socials.linkedin },
      { label: "GitHub ↗", href: SITE_CONFIG.socials.github },
      { label: "Back to menu" },
    ],
  },
};

const CurrentWorkPrompt: ChatPrompt = {
  label: "What are you working on?",
  botResponse: {
    botChat: [
      "I'm a Product Design Technologist at Doximity, where I'm the lead designer for the AMiON desktop product and support design and UI consistency across the app and marketing pages.",
      "I also work heavily with AI tools across design and development, including Claude Design, Codex, writing custom skills, and side projects like brah-mcp.",
    ],
    prompts: [
      { label: "Doximity ↗", href: SITE_CONFIG.companyUrl },
      { label: "Explore brah-mcp ↗", href: SITE_CONFIG.socials.mcp },
      { label: "Back to menu" },
    ],
  },
};

const McpPrompt: ChatPrompt = {
  label: "Tell me about brah-mcp",
  botResponse: {
    botChat: [
      "brah-mcp is my personal Model Context Protocol server that lets AI assistants query my career and projects directly.",
      "Feel free to check out the source code on GitHub!",
    ],
    prompts: [
      { label: "View brah-mcp ↗", href: SITE_CONFIG.socials.mcp },
      { label: "Back to menu" },
    ],
  },
};

const CollaboratePrompt: ChatPrompt = {
  label: "Open to collaborating?",
  botResponse: {
    botChat: [
      "I'm always glad to connect on thoughtful design-engineering ideas or volunteer on projects with a good cause.",
      "Want to reach out?",
    ],
    prompts: [
      { label: "Email ↗", href: SITE_CONFIG.email },
      { label: "LinkedIn ↗", href: SITE_CONFIG.socials.linkedin },
      { label: "Back to menu" },
    ],
  },
};

const INITIAL_CHAT: React.ReactNode[] = [
  <>
    Sup, brah? <Emoji label="shaka">🤙</Emoji>
  </>,
  "Thanks for stopping by. What would you like to chat about?",
];

const LOOP_CHAT: React.ReactNode[] = ["Anything else you want to check out?"];

const INITIAL_PROMPTS: ChatPrompt[] = [
  SayHiPrompt,
  GetInTouchPrompt,
  CurrentWorkPrompt,
  McpPrompt,
  CollaboratePrompt,
];

interface ChatBotProps {
  isOpen: boolean;
  close: () => void;
}

const MESSAGE_DELAY_MS = 440;

export const ChatBot: React.FC<ChatBotProps> = ({ isOpen, close }) => {
  const [messages, setMessages] = useState<ChatEntry[]>([]);
  const [prompts, setPrompts] = useState<ChatPrompt[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const timersRef = useRef<number[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const enqueueBotSequence = useCallback(
    (botMessages: React.ReactNode[], nextPrompts: ChatPrompt[]) => {
      clearTimers();
      setPrompts([]);
      setIsTyping(true);

      botMessages.forEach((content, index) => {
        const timerId = window.setTimeout(() => {
          setMessages((prev) => [
            ...prev,
            { id: createMessageId(), sender: "bot", content },
          ]);

          if (index === botMessages.length - 1) {
            const promptTimer = window.setTimeout(() => {
              setIsTyping(false);
              setPrompts(nextPrompts);
            }, 260);
            timersRef.current.push(promptTimer);
          }
        }, (index + 1) * MESSAGE_DELAY_MS);
        timersRef.current.push(timerId);
      });
    },
    [clearTimers]
  );

  useEffect(() => {
    if (isOpen) {
      setMessages([]);
      enqueueBotSequence(INITIAL_CHAT, INITIAL_PROMPTS);
    } else {
      clearTimers();
      setMessages([]);
      setPrompts([]);
      setIsTyping(false);
    }
    return clearTimers;
  }, [isOpen, enqueueBotSequence, clearTimers]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, prompts, isTyping]);

  const handleSelectPrompt = useCallback(
    (prompt: ChatPrompt) => {
      setMessages((prev) => [
        ...prev,
        { id: createMessageId(), sender: "user", content: prompt.label },
      ]);

      if (prompt.botResponse) {
        enqueueBotSequence(
          prompt.botResponse.botChat,
          prompt.botResponse.prompts || INITIAL_PROMPTS
        );
      } else {
        enqueueBotSequence(LOOP_CHAT, INITIAL_PROMPTS);
      }
    },
    [enqueueBotSequence]
  );

  return (
    <ChatFrame isOpen={isOpen} close={close}>
      {messages.map((msg) =>
        msg.sender === "bot" ? (
          <BotText key={msg.id}>{msg.content}</BotText>
        ) : (
          <UserText key={msg.id}>{msg.content}</UserText>
        )
      )}

      {isTyping && (
        <div
          aria-label="Brah Bot is typing"
          className="px-3.5 py-2.5 rounded-[6px] rounded-tl-[2px] bg-surface-subtle border border-hairline inline-flex items-center gap-1"
        >
          {[0, 1, 2].map((dot) => (
            <motion.span
              key={dot}
              className="w-1.5 h-1.5 rounded-full bg-ink-muted"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{
                duration: 0.9,
                repeat: Infinity,
                delay: dot * 0.18,
              }}
            />
          ))}
        </div>
      )}

      {prompts.length > 0 && (
        <motion.ul
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="flex flex-wrap gap-1.5 pt-1"
        >
          {prompts.map((prompt) => (
            <li key={prompt.label}>
              {prompt.href ? (
                <a
                  href={prompt.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-underline"
                >
                  <Prompt as="span">{prompt.label}</Prompt>
                </a>
              ) : (
                <Prompt onClick={() => handleSelectPrompt(prompt)}>
                  {prompt.label}
                </Prompt>
              )}
            </li>
          ))}
        </motion.ul>
      )}
      <div ref={bottomRef} />
    </ChatFrame>
  );
};
