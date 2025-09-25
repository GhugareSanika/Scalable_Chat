"use client";
import { useState, FormEvent } from "react";
import { useSocket } from "../context/SocketProvider";
import styles from "./page.module.css";

export default function Page() {
  const { sendMessage, messages } = useSocket();
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      sendMessage(message);
      setMessage(""); 
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSubmit(e as any);
    }
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <h1 className={styles.headerTitle}>Live Chat</h1>
        <div className={styles.connectionStatus}>
          <div className={styles.connectionDot}></div>
          <span className={styles.connectionText}>Connected</span>
        </div>
      </div>

      {/* Messages Container */}
      <div className={styles.messagesContainer}>
        <div className={styles.messagesWrapper}>
          {messages.length === 0 ? (
            <div className={styles.emptyState}>
              <div className={styles.emptyStateIcon}>
                <svg viewBox="0 0 24 24">
                  <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <p className={styles.emptyStateTitle}>No messages yet</p>
              <p className={styles.emptyStateSubtitle}>
                Start the conversation!
              </p>
            </div>
          ) : (
            <div className={styles.messagesList}>
              {messages.map((e, index) => (
                <div key={index} className={styles.messageItem}>
                  <div className={styles.messageContent}>
                    <div className={styles.messageNumber}>{index + 1}</div>
                    <div className={styles.messageText}>{e}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Input Section */}
      <div className={styles.inputSection}>
        <div className={styles.inputWrapper}>
          <div className={styles.inputForm}>
            <div className={styles.inputContainer}>
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className={styles.messageInput}
              />
              <div className={styles.inputIcon}>
                <svg viewBox="0 0 24 24">
                  <path d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-1.586l-4.707 4.707z" />
                </svg>
              </div>
            </div>
            <button
              onClick={handleSubmit}
              className={styles.sendButton}
              disabled={!message.trim()} // Disable if empty
            >
              <span>Send</span>
              <svg viewBox="0 0 24 24">
                <path d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
