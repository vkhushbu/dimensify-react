import { Modal } from 'antd';

export function checkAuth(): boolean {
  const authToken = localStorage.getItem('authToken');
  if (!authToken) {
    Modal.warning({
      title: 'Authentication Required',
      content: 'Please log in to generate models.',
      okText: 'Login',
      onOk: () => {
        // Assuming you have a way to open the login modal
        // You might need to adjust this based on your auth flow
        window.location.href = '/pricing'; // or wherever your login is
      }
    });
    return false;
  }
  return true;
} 