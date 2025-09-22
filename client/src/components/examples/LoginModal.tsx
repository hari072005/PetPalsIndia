import { useState } from 'react';
import { Button } from '@/components/ui/button';
import LoginModal from '../LoginModal';

export default function LoginModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-8">
      <Button onClick={() => setIsOpen(true)} data-testid="open-modal">
        Open Login Modal
      </Button>
      <LoginModal 
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onLoginSuccess={(userType) => {
          console.log('Login successful for user type:', userType);
          setIsOpen(false);
        }}
      />
    </div>
  );
}