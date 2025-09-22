import Header from '../Header';

export default function HeaderExample() {
  return (
    <Header 
      onLoginClick={() => console.log('Login clicked from example')}
      onSignupClick={() => console.log('Signup clicked from example')}
    />
  );
}