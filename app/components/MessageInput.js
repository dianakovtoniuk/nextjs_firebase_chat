import React from 'react';
import { FaPaperPlane } from 'react-icons/fa';

function MessageInput({ sendMessage, message, setMessage }) {
  return (
    <div className='relative flex items-center p-4 border-t border-gray-200'>
      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        type='text'
        placeholder='Type a message...'
        className='flex-1 border-none p-2 outline-none'
      />

      <FaPaperPlane onClick={() => sendMessage()} className='text-blue-500 cursor-pointer ml-2' />
    </div>
  );
}

export default MessageInput;