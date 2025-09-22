import HeroSection from '../HeroSection';

export default function HeroSectionExample() {
  return (
    <HeroSection 
      onSearchClick={(city) => console.log('Search clicked for city:', city)}
      onGetStartedClick={() => console.log('Get Started clicked from example')}
    />
  );
}