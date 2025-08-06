// components/ChatWindow.tsx
"use client"; // สำหรับ Next.js App Router

import React, { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';

interface ChatMessage {
  user: string;
  text: string;
}

interface ChatWindowProps {
  roomId: string;
  currentUser: string;
}

const socket = io('http://localhost:4000'); // เชื่อมต่อไปยัง Socket.io Server

const ChatWindow: React.FC<ChatWindowProps> = ({ roomId, currentUser }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    socket.emit('joinRoom', roomId);

    socket.on('message', (message: ChatMessage) => {
      setMessages((prevMessages) => [...prevMessages, message]);
    });

    return () => {
      socket.off('message');
      // ไม่ต้อง disconnect socket ที่นี่ถ้าต้องการให้มันยังคงเชื่อมต่อ
      // socket.disconnect(); // ถ้าคุณต้องการตัดการเชื่อมต่อเมื่อ component ถูก unmount
    };
  }, [roomId]);

  useEffect(() => {
    // เลื่อนลงไปด้านล่างสุดของแชทเมื่อมีข้อความใหม่
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputMessage.trim()) {
      socket.emit('sendMessage', { roomId, message: inputMessage, user: currentUser });
      setInputMessage('');
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-md p-4">
      <div className="flex-grow overflow-y-auto mb-4 border rounded p-2">
        {messages.map((msg, index) => (
          <div key={index} className={`mb-1 ${msg.user === currentUser ? 'text-right' : 'text-left'}`}>
            <span className="font-bold">{msg.user}: </span>
            <span>{msg.text}</span>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={sendMessage} className="flex">
        <input
          type="text"
          className="flex-grow p-2 border rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Type a message..."
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded-r-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default ChatWindow;