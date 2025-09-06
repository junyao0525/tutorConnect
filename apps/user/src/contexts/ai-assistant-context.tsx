'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

interface AIAssistantContextType {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  userRole: 'student' | 'tutor';
  userName: string;
  hasNewMessages: boolean;
  setHasNewMessages: (hasNew: boolean) => void;
}

const AIAssistantContext = createContext<AIAssistantContextType | undefined>(
  undefined
);

export function AIAssistantProvider({
  children,
  userRole,
  userName
}: {
  children: React.ReactNode;
  userRole: 'student' | 'tutor';
  userName: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasNewMessages, setHasNewMessages] = useState(false);

  // Listen for new messages when chat is closed
  useEffect(() => {
    if (!isOpen) {
      // Simulate receiving new messages when chat is closed
      // In a real app, this would come from WebSocket or polling
      const interval = setInterval(() => {
        // Simulate occasional new messages
        if (Math.random() < 0.1) {
          // 10% chance every 30 seconds
          setHasNewMessages(true);
        }
      }, 30000);

      return () => clearInterval(interval);
    } else {
      setHasNewMessages(false);
    }
  }, [isOpen]);

  const value = {
    isOpen,
    setIsOpen,
    userRole,
    userName,
    hasNewMessages,
    setHasNewMessages
  };

  return (
    <AIAssistantContext.Provider value={value}>
      {children}
    </AIAssistantContext.Provider>
  );
}

export function useAIAssistant() {
  const context = useContext(AIAssistantContext);
  if (context === undefined) {
    throw new Error(
      'useAIAssistant must be used within an AIAssistantProvider'
    );
  }
  return context;
}
