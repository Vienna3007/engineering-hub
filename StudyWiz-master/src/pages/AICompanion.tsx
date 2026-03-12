import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import '../styles/chatbot.css';
import { app } from '../firebaseConfig.ts';
import { getFirestore, collection, addDoc, onSnapshot, query, orderBy, Timestamp } from 'firebase/firestore';

// Initialize Firestore
const db = getFirestore(app);

// Define types for chat messages
interface ChatMessage {
  id?: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Timestamp;
  userId?: string;
}

export default function AICompanion() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    // Generate a random user ID if not exists
    if (!userId) {
      const newUserId = 'user_' + Math.random().toString(36).substring(2, 15);
      setUserId(newUserId);
    }

    // Initialize Chatbase
    const script = document.createElement('script');
    script.innerHTML = `
      (function(){if(!window.chatbase||window.chatbase("getState")!=="initialized"){window.chatbase=(...arguments)=>{if(!window.chatbase.q){window.chatbase.q=[]}window.chatbase.q.push(arguments)};window.chatbase=new Proxy(window.chatbase,{get(target,prop){if(prop==="q"){return target.q}return(...args)=>target(prop,...args)}})}const onLoad=function(){const script=document.createElement("script");script.src="https://www.chatbase.co/embed.min.js";script.id="BThFo0hv8finFzttzfWe7";script.domain="www.chatbase.co";document.body.appendChild(script)};if(document.readyState==="complete"){onLoad()}else{window.addEventListener("load",onLoad)}})();
    `;
    document.head.appendChild(script);

    // Function to adjust iframe positioning
    const adjustIframePosition = () => {
      const iframe = document.querySelector('iframe[src*="chatbase.co"]') as HTMLIFrameElement;
      if (iframe) {
        iframe.style.position = 'fixed';
        iframe.style.top = '0';
        iframe.style.left = '0';
        iframe.style.width = '100%';
        iframe.style.height = '100%';
        iframe.style.border = 'none';
        iframe.style.zIndex = '40';
      }
    };

    // Check for iframe periodically until it exists
    const checkInterval = setInterval(() => {
      if (document.querySelector('iframe[src*="chatbase.co"]')) {
        adjustIframePosition();
        clearInterval(checkInterval);
        
        // Set up message listener after iframe is loaded
        setupMessageListener();
      }
    }, 100);

    // Function to set up message listener
    const setupMessageListener = () => {
      // Listen for messages from the iframe
      window.addEventListener('message', async (event) => {
        // Verify the message is from chatbase.co
        if (event.origin !== 'https://www.chatbase.co') return;
        
        try {
          // Check if the message contains chat data
          if (event.data && event.data.type === 'chat_message') {
            const messageData = event.data.message;
            
            // Store the message in Firebase
            await addDoc(collection(db, 'chat_messages'), {
              text: messageData.text,
              sender: messageData.sender,
              timestamp: Timestamp.now(),
              userId: userId
            });
          }
        } catch (error) {
          console.error('Error storing chat message:', error);
        }
      });
    };

    // Set up real-time listener for chat messages
    const chatMessagesRef = collection(db, 'chat_messages');
    const q = query(chatMessagesRef, orderBy('timestamp', 'asc'));
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const newMessages: ChatMessage[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data() as ChatMessage;
        newMessages.push({
          id: doc.id,
          text: data.text,
          sender: data.sender,
          timestamp: data.timestamp,
          userId: data.userId
        });
      });
      
      // Only update messages for the current user
      const userMessages = newMessages.filter(msg => msg.userId === userId);
      setMessages(userMessages);
    });

    return () => {
      clearInterval(checkInterval);
      unsubscribe();
      
      // Cleanup
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
      // Remove any chatbase iframes
      const chatbaseIframes = document.querySelectorAll('iframe[src*="chatbase.co"]');
      chatbaseIframes.forEach(iframe => iframe.remove());
    };
  }, [userId]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-30"
    >
      <div className="absolute top-4 left-4 z-50">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center px-4 py-2 text-white bg-blue-500/80 hover:bg-blue-600/80 rounded-lg backdrop-blur-sm transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </button>
      </div>
      <div id="chatbase-container" className="fixed inset-0 z-40" />
    </motion.div>
  );
}