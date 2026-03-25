import { useState, useEffect, useCallback } from 'react';

export const useRole = () => {
  const [role, setRole] = useState('frontend');

  useEffect(() => {
    const handleUrlChange = () => {
      const searchParams = new URLSearchParams(window.location.search);
      const currentRole = searchParams.get('role');
      if (currentRole === 'ds' || currentRole === 'frontend') {
        setRole(currentRole);
      } else {
        setRole('frontend');
      }
    };

    // Initial check
    handleUrlChange();

    // Listen to popstate for browser back/forward buttons
    window.addEventListener('popstate', handleUrlChange);

    return () => {
      window.removeEventListener('popstate', handleUrlChange);
    };
  }, []);

  const toggleRole = useCallback(() => {
    const newRole = role === 'frontend' ? 'ds' : 'frontend';
    
    // Update the URL without reloading the page
    const newUrl = new URL(window.location);
    newUrl.searchParams.set('role', newRole);
    window.history.pushState({}, '', newUrl);
    
    // Trigger state update
    setRole(newRole);
    
    // Manually dispatch popstate event so other components picking up the hook can react (if we wanted global sync, but local state handles it here)
    const navEvent = new PopStateEvent('popstate');
    window.dispatchEvent(navEvent);
  }, [role]);

  return { role, toggleRole };
};
