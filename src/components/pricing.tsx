const handlePurchaseSuccess = async () => {
  // ... existing code ...
  
  // Force refresh user data
  const authToken = localStorage.getItem('authToken');
  try {
    const response = await fetch(`${API.backendBase}/profile`, {
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });
    const data = await response.json();
    if (data.data?.generationLeft !== undefined) {
      window.dispatchEvent(new CustomEvent('updateGenerations', { 
        detail: data.data.generationLeft 
      }));
    }
  } catch (error) {
    console.error('Error updating user data:', error);
  }
}; 