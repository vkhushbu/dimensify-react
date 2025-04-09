import { API } from './api-constants';

export async function checkCredits(showModal?: (message: string) => void): Promise<boolean> {
  try {
    const authToken = localStorage.getItem('authToken');
    console.log('Checking credits with token:', authToken);
    
    const response = await fetch(`${API.backendBase}/profile`, {
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });
    
    if(response.status === 401 || response.status === 403) {
      localStorage.removeItem("authToken");
      window.location.reload();
      throw new Error("Session expired, please login again");
    }

    const data = await response.json();
    console.log('Credit check response:', data);
    
    // Explicitly check if generations are 0
    const generationsLeft = data.data?.generationLeft ?? 0;
    console.log('Generations left:', generationsLeft);
    
    if (generationsLeft <= 0) {
      console.log('No credits available, showing notification');
      if (showModal) {
        showModal('You have no generations left. Please purchase a plan to continue generating.');
      }
      return false;
    }
    
    console.log('Credits available, proceeding with generation');
    return true;
  } catch (error) {
    console.error('Error checking credits:', error);
    return false;
  }
} 