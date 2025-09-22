import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, MapPin } from 'lucide-react';
import heroImage from '@assets/generated_images/Indian_families_with_pets_at_home_55ea79ba.png';

interface HeroSectionProps {
  onSearchClick?: (city: string) => void;
  onGetStartedClick?: () => void;
}

export default function HeroSection({ onSearchClick, onGetStartedClick }: HeroSectionProps) {
  const [selectedCity, setSelectedCity] = useState('');

  const indianCities = [
    'Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Hyderabad', 
    'Kolkata', 'Pune', 'Jaipur', 'Ahmedabad', 'Lucknow'
  ];

  const handleSearch = () => {
    console.log('Search clicked for city:', selectedCity);
    onSearchClick?.(selectedCity);
  };

  const handleGetStarted = () => {
    console.log('Get Started clicked');
    onGetStartedClick?.();
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Happy Indian families with their pets" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Find trusted pet lovers to care for your pet in India
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto">
          Connect with caring pet sitters in your city who will love your pets as their own - completely free of cost
        </p>

        {/* Search Section */}
        <div className="bg-white/95 backdrop-blur-sm rounded-xl p-6 mb-8 max-w-2xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Select value={selectedCity} onValueChange={setSelectedCity}>
                <SelectTrigger className="w-full h-12" data-testid="select-city">
                  <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
                  <SelectValue placeholder="Select your city" />
                </SelectTrigger>
                <SelectContent>
                  {indianCities.map((city) => (
                    <SelectItem key={city} value={city} data-testid={`city-${city.toLowerCase()}`}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button 
              size="lg" 
              className="h-12 px-8"
              onClick={handleSearch}
              disabled={!selectedCity}
              data-testid="button-search-sitters"
            >
              <Search className="w-4 h-4 mr-2" />
              Find Sitters
            </Button>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            variant="outline" 
            className="bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm h-12 px-8"
            onClick={handleGetStarted}
            data-testid="button-get-started"
          >
            Get Started Free
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm h-12 px-8"
            data-testid="button-become-sitter"
          >
            Become a Pet Sitter
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-gray-300">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-pet-success rounded-full"></div>
            <span>100% Free Platform</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-pet-success rounded-full"></div>
            <span>Verified Pet Lovers</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-pet-success rounded-full"></div>
            <span>Available Across India</span>
          </div>
        </div>
      </div>
    </section>
  );
}