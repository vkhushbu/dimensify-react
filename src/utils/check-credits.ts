import { Modal } from 'antd';
import { API } from './api-constants';

export async function checkCredits(): Promise<boolean> {
  try {
    const authToken = localStorage.getItem('authToken');
    console.log('Checking credits with token:', authToken);
    
    const response = await fetch(`${API.backendBase}/profile`, {
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });
    
    const data = await response.json();
    console.log('Credit check response:', data);
    
    // Explicitly check if generations are 0
    const generationsLeft = data.data?.generationLeft ?? 0;
    console.log('Generations left:', generationsLeft);
    
    if (generationsLeft <= 0) {
      console.log('No credits available');
      Modal.warning({
        title: 'No Credits Left',
        content: 'You have no generations left. Please purchase a plan to continue generating.',
        okText: 'Buy Plan',
        onOk: () => {
          window.location.href = '/pricing';
        }
      });
      return false;
    }
    
    console.log('Credits available, proceeding with generation');
    return true;
  } catch (error) {
    console.error('Error checking credits:', error);
    return false;
  }
} 