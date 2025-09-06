import AIAssistantLayout from '@/components/ai-assistant-layout';

export default function StudentLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <AIAssistantLayout userRole="student" userName="Alex Johnson">
      {children}
    </AIAssistantLayout>
  );
}
