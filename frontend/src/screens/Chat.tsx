import { useState, useRef, useEffect } from 'react';
import styles from './Chat.module.css';
import { Send, AlertCircle } from 'lucide-react';

interface Message {
  text: string;
  isUser: boolean;
  timestamp: Date;
}

function Chat() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const feedRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll to bottom whenever messages change
  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [messages, loading]);

  // Auto-resize textarea
  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
    const el = e.target;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 120) + 'px';
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSend = () => {
    if (message.trim() === '' || loading) return;

    const userMessage: Message = {
      text: message.trim(),
      isUser: true,
      timestamp: new Date(),
    };

    const currentMessage = message.trim();
    setMessages((prev) => [...prev, userMessage]);
    setMessage('');
    setError(null);
    setLoading(true);

    // Reset textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }

    fetch('http://localhost:8000/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: currentMessage }),
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Server error: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const botMessage: Message = {
          text: data.answer,
          isUser: false,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, botMessage]);
      })
      .catch((err) => {
        setError(err.message || 'Something went wrong. Please try again.');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const formatTime = (date: Date) =>
    date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className={styles.chatPage}>
      {/* ── Header ── */}
      <div className={styles.chatHeader}>
        <div className={styles.botAvatar}>🤖</div>
        <div className={styles.headerInfo}>
          <h2>QA Assistant</h2>
          <span>
            <span className={styles.onlineDot} />
            Online · Ready to help
          </span>
        </div>
      </div>

      {/* ── Message Feed ── */}
      <div className={styles.messagesFeed} ref={feedRef}>
        {messages.length === 0 && !loading && (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>💬</div>
            <p>Start the conversation</p>
            <small>Ask me anything about your uploaded documents.</small>
          </div>
        )}

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`${styles.messageRow} ${msg.isUser ? styles.user : styles.bot}`}
          >
            {/* Avatar */}
            <div
              className={`${styles.avatar} ${
                msg.isUser ? styles.userAvatar : styles.botAvatar
              }`}
            >
              {msg.isUser ? '👤' : '🤖'}
            </div>

            {/* Bubble + Timestamp */}
            <div className={styles.bubbleWrapper}>
              <div className={styles.bubble}>{msg.text}</div>
              <span className={styles.timestamp}>{formatTime(msg.timestamp)}</span>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {loading && (
          <div className={styles.typingRow}>
            <div className={`${styles.avatar} ${styles.botAvatar}`}>🤖</div>
            <div className={styles.typingBubble}>
              <span className={styles.typingDot} />
              <span className={styles.typingDot} />
              <span className={styles.typingDot} />
            </div>
          </div>
        )}

        {/* Error banner */}
        {error && (
          <div className={styles.errorBanner}>
            <AlertCircle size={16} />
            {error}
          </div>
        )}
      </div>

      {/* ── Input Bar ── */}
      <div className={styles.inputBar}>
        <div className={styles.inputWrapper}>
          <textarea
            ref={textareaRef}
            className={styles.textarea}
            value={message}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            placeholder="Type a message… (Enter to send)"
            rows={1}
            disabled={loading}
          />
        </div>
        <button
          className={styles.sendBtn}
          onClick={handleSend}
          disabled={loading || message.trim() === ''}
          aria-label="Send message"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}

export default Chat;