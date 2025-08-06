// app/page.tsx
import ChatWindow from '@/components/ChatWindow';

export default function Home() {
  const exampleRoomId = "job_123"; // Room ID ต้องเหมือนเดิม!
  const exampleUser = "Caregiver_Bob"; // เปลี่ยนชื่อผู้ใช้เป็น "Caregiver_Bob"

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-100">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">HealthConnect Chat</h1>
    <div className="w-full max-w-lg h-96">
        <ChatWindow roomId={exampleRoomId} currentUser={exampleUser} />
    </div>
  </main>
  );
}