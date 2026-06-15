import { io } from 'socket.io-client';
import toast from 'react-hot-toast';

const eventLabels = {
  new_email: 'New email received',
  new_ticket: 'New ticket created',
  invoice_created: 'Invoice created',
  meeting_created: 'Meeting created',
  agent_completed: 'Agent orchestration completed',
  workflow_executed: 'Workflow executed'
};

export function connectSocket(queryClient) {
  const socket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000', {
    withCredentials: true
  });

  Object.entries(eventLabels).forEach(([eventName, label]) => {
    socket.on(eventName, () => {
      toast.success(label);
      queryClient.invalidateQueries();
    });
  });

  return socket;
}
