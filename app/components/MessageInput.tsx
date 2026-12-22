import React, { useState, type Dispatch, type SetStateAction } from 'react';
import { FaPaperPlane } from 'react-icons/fa';
import EmojiPicker, { type EmojiClickData } from 'emoji-picker-react';

interface MessageInputProps {
  sendMessage: () => void;
  message: string;
  setMessage: Dispatch<SetStateAction<string>>;
}

function MessageInput({ sendMessage, message, setMessage }: MessageInputProps) {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false); 

  const handleEmojiClick = (emojiData: EmojiClickData) => {
    // Append the selected emoji to the message state
    setMessage((prevMessage) => prevMessage + emojiData.emoji);
  };

  return (
    <div className='relative flex items-center p-4 border-t border-gray-200'>
       {/* Emoji Picker Button */}
      <button onClick={() => setShowEmojiPicker(!showEmojiPicker)}>
        😊
      </button>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        type='text'
        placeholder='Type a message...'
        className='flex-1 border-none p-2 outline-none'
      />

      <FaPaperPlane onClick={() => sendMessage()} className='text-blue-500 cursor-pointer ml-2' />

      {showEmojiPicker && (
        <div className='absolute right-0 bottom-full p-2'>
          <EmojiPicker
            onEmojiClick={handleEmojiClick}
            autoFocusSearch={false}
          />
        </div>
      )}
    </div>
  );
}

export default MessageInput;