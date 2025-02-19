import { useState, useEffect } from 'react';
import { setAuthModalCallback } from '@/utils/auth-check';
import AuthSidebar from '@/components/auth-sidebar';

const Layout = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    setAuthModalCallback((show) => {
      setShowAuthModal(show);
    });
  }, []);

  return (
    <>
      {/* Your layout content */}
      <AuthSidebar 
        open={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        setIsAuthenticated={(value) => {
          if (value) {
            setShowAuthModal(false);
          }
        }}
      />
    </>
  );
};

export default Layout; 