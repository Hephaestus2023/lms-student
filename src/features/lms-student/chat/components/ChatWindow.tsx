'use client';

import { useEffect, useRef, useState } from 'react';
import { X, Send, Trash2 } from 'lucide-react';
import { IChatMessage } from '@/types/Chat';
import { sendMessage } from '@/services/chat/chatServices';
import { useCommonTranslation, useCourseTranslation } from '@/hooks/useTranslation';
import { useAccountInfo } from '@/contexts/AccountContext';
import MarkdownContent from '@/shared/MarkdownContent';

interface ChatWindowProps {
  onClose: () => void;
}

const STORAGE_KEY = 'chat_messages';

export default function ChatWindow({ onClose }: ChatWindowProps) {
  const { t: tCommon } = useCommonTranslation();
  const { requestConnect, user } = useAccountInfo();

  const [messages, setMessages] = useState<IChatMessage[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const { t: tCourse } = useCourseTranslation();
  const prevCountRef = useRef<number>(0);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = (behavior: ScrollBehavior = 'smooth') => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior, block: 'end' });
      return;
    }
    if (scrollContainerRef.current) {
      const el = scrollContainerRef.current;
      el.scrollTop = el.scrollHeight;
    }
  };
  const buildHello = (): IChatMessage => ({
    message_id: 'hello',
    content: tCommon('assistant.hello'),
    role: 'assistant',
    created_at: new Date(),
  });

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    if (user !== null && !user.is_connect_gemini) {
      requestConnect();
      return;
    }

    const userMessage: IChatMessage = {
      message_id: Date.now().toString(),
      content: inputValue,
      role: 'user',
      created_at: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsSending(true);
    setInputValue('');

    const pendingId = `pending-${Date.now()}`;
    const pendingMessage: IChatMessage = {
      message_id: pendingId,
      content: tCourse('chat.typing'),
      role: 'assistant',
      created_at: new Date(),
      isPending: true,
    };
    setMessages((prev) => [...prev, pendingMessage]);

    try {
      const response = await sendMessage(inputValue);
      setMessages((prev) => prev.map((msg) => (msg.message_id === pendingId ? response : msg)));
    } catch (error) {
      setMessages((prev) =>
        prev.map((msg) => (msg.message_id === pendingId ? { ...msg, content: tCommon('toast.send.error') } : msg))
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleClearLocal = () => {
    const confirmed =
      typeof window === 'undefined'
        ? false
        : window.confirm(tCourse('chat.clear_confirm') || 'Xóa toàn bộ lịch sử trò chuyện trên thiết bị này?');
    if (!confirmed) return;

    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    setMessages([buildHello()]);
  };

  useEffect(() => {
    try {
      const raw = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
      if (raw) {
        const parsed: IChatMessage[] = JSON.parse(raw);
        const revived = parsed.map((m) => ({
          ...m,
          created_at: new Date(m.created_at),
        }));
        setMessages(revived.length ? revived : [buildHello()]);
      } else {
        setMessages([buildHello()]);
      }
    } catch {
      setMessages([buildHello()]);
    }
  }, []);

  useEffect(() => {
    if (messages.length) {
      const id = window.setTimeout(() => scrollToBottom('instant' as ScrollBehavior), 0);
      return () => window.clearTimeout(id);
    }
  }, [messages.length]);

  useEffect(() => {
    try {
      if (messages.length) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
      }
    } catch {}
  }, [messages]);

  useEffect(() => {
    const prev = prevCountRef.current;
    const curr = messages.length;
    if (curr > prev) {
      scrollToBottom('smooth');
    }
    prevCountRef.current = curr;
  }, [messages]);

  return (
    <div className="fixed bottom-20 right-6 w-96 h-[450px] bg-white rounded-lg shadow-2xl flex flex-col border border-gray-200 z-50">
      {/* Header */}
      <div className="bg-gradient p-4 rounded-t-lg flex items-center justify-between">
        <div>
          <h2 className="font-bold text-lg">Chat Support</h2>
          <p className="text-xs text-blue-100">{tCommon('assistant.assistant_desc')}</p>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={handleClearLocal}
            title={tCommon('assistant.clear_history') || 'Xóa lịch sử'}
            className="hover:bg-blue-700/60 p-1 rounded transition-colors"
            aria-label="Clear chat history"
          >
            <Trash2 size={18} />
          </button>

          <button
            onClick={onClose}
            className="hover:bg-blue-700 p-1 rounded transition-colors"
            aria-label="Close chat"
            title={tCommon('common.close') || 'Đóng'}
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollContainerRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((message) => (
          <div key={message.message_id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-xs px-4 py-2 rounded-lg ${
                message.role === 'user'
                  ? 'bg-blue-500 text-white rounded-br-none'
                  : 'bg-gray-200 text-gray-800 rounded-bl-none'
              }`}
            >
              {message.role === 'user' ? (
                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              ) : (
                <MarkdownContent className={`${message.isPending ? 'text-wave' : ''}`} content={message.content} />
              )}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="border-t border-gray-200 p-4 bg-white rounded-b-lg">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleSendMessage();
              }
            }}
            placeholder={tCommon('assistant.placeholder')}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
          <button
            onClick={handleSendMessage}
            className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg transition-colors"
            aria-label="Send"
            title={tCommon('common.send') || 'Gửi'}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
