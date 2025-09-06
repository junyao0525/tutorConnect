import AIAssistantLayout from '@/components/ai-assistant-layout';

export default function TutorLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <AIAssistantLayout userRole="tutor" userName="Dr. Sarah Chen">
      {children}
    </AIAssistantLayout>
  );
}
