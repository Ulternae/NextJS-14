"use client";
import { useChat } from '@ai-sdk/react';
import { useState } from 'react';

const Chat = () =>  {
const { messages, sendMessage, status } = useChat(); 
  const [input, setInput] = useState('');

  return (
    <main className="mx-auto w-full h-screen max-w-lg p-4 flex flex-col">
      <section className="mb-auto">
        {messages.map((m) => (
          <div className="mb-4" key={m.id}>
            {m.role === 'user' ? 'User: ' : 'AI: '}

            {m.parts?.map((part, i) =>
              part.type === 'text' ? <span key={i}>{part.text}</span> : null
            )}
          </div>
        ))}
      </section>

      <form
        className="flex space-x-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (input.trim()) {
            sendMessage({ text: input });
            setInput('');
          }
        }}
      >
        <input
          className="rounded-md p-2 text-black flex-1"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Say something..."
          disabled={status !== 'ready'}
        />
        <button
          className="border-solid border-2 border-white p-2 rounded-md disabled:opacity-50"
          type="submit"
          disabled={status !== 'ready' || !input.trim()}
        >
          Send
        </button>
      </form>
    </main>
  );
}

export { Chat };
