'use client';

import AIAssistantChat from '@/components/ai-assistant-chat';
import { AIAssistantProvider } from '@/contexts/ai-assistant-context';

interface AIAssistantLayoutProps {
  children: React.ReactNode;
  userRole: 'student' | 'tutor';
  userName: string;
}

export default function AIAssistantLayout({
  children,
  userRole,
  userName
}: AIAssistantLayoutProps) {
  return (
    <AIAssistantProvider userRole={userRole} userName={userName}>
      {children}
      <AIAssistantChat />
    </AIAssistantProvider>
  );
}
