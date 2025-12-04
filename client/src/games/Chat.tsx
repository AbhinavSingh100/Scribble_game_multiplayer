import React, { useState, useRef, useEffect } from 'react'

interface Message {
    text: string;
    sender?: string; // For user messages
    type: 'user' | 'system';
}

// Dummy data for demonstration
const initialMessages: Message[] = [
    { text: 'Welcome to the game!', type: 'system' },
    { text: 'Hello everyone!', sender: 'Bob', type: 'user' },
    { text: 'Abhinav guessed the correct word', type: 'system' },
    { text: 'Nice one!', sender: 'Alice', type: 'user' },
];

const Chat = () => {
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [newMessage, setNewMessage] = useState('');
    const chatBodyRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to the bottom
    useEffect(() => {
        if (chatBodyRef.current) {
            chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (newMessage.trim() === '') return;

        // In a real app, you'd have the current user's name
        const userMessage: Message = { text: newMessage, sender: 'You', type: 'user' };
        setMessages([...messages, userMessage]);
        setNewMessage('');
    };

  return (
    <div className="w-full h-full flex flex-col p-4 border rounded-lg shadow-md bg-gray-50">
        <h2 className="text-2xl font-bold mb-4 text-center">Chat</h2>
        <div ref={chatBodyRef} className="flex-grow overflow-y-auto mb-4 space-y-2 pr-2">
            {messages.map((msg, index) => (
                <div key={index}>
                    {msg.type === 'system' ? (
                        <p className="text-sm text-blue-600 italic text-center">{msg.text}</p>
                    ) : (
                        <p className="text-sm">
                            <span className="font-semibold">{msg.sender}: </span>
                            {msg.text}
                        </p>
                    )}
                </div>
            ))}
        </div>
        <form onSubmit={handleSendMessage} className="flex">
            <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type your guess..."
                className="flex-1 p-2 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button type="submit" className="px-4 py-2 bg-blue-500 text-white font-semibold rounded-r-lg hover:bg-blue-600">
                Send
            </button>
        </form>
    </div>
  )
}

export default Chat