import { useState } from 'react';
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import NotFound from "@/pages/not-found";

// Import our components
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import PetRequestCard from "@/components/PetRequestCard";
import SitterProfileCard from "@/components/SitterProfileCard";
import Footer from "@/components/Footer";
import LoginModal from "@/components/LoginModal";

function Home() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  
  //todo: remove mock functionality
  const mockRequests = [
    {
      id: '1',
      petType: 'Dog',
      location: 'Bangalore',
      startDate: '2024-01-15',
      endDate: '2024-01-20',
      notes: 'My golden retriever is very friendly and loves playing. He needs to be walked twice a day and enjoys playing fetch.',
      ownerName: 'Priya Sharma',
      postedDate: '2 days ago'
    },
    {
      id: '2',
      petType: 'Cat',
      location: 'Mumbai',
      startDate: '2024-01-18',
      endDate: '2024-01-25',
      notes: 'Two indoor cats that are very low maintenance. They just need feeding twice a day and some playtime.',
      ownerName: 'Arjun Patel',
      postedDate: '1 day ago'
    },
    {
      id: '3',
      petType: 'Dog',
      location: 'Delhi',
      startDate: '2024-01-22',
      endDate: '2024-01-24',
      notes: 'Small Pomeranian who is very gentle and loves attention. Perfect for first-time pet sitters.',
      ownerName: 'Meera Singh',
      postedDate: '3 hours ago'
    }
  ];

  //todo: remove mock functionality
  const mockSitters = [
    {
      id: '1',
      name: 'Rahul Mehta',
      location: 'Mumbai',
      rating: 4.8,
      reviewCount: 23,
      description: 'I am a passionate animal lover with 3 years of experience caring for dogs and cats. I work from home so I can provide constant attention and care.',
      availability: ['Weekends', 'Evenings'],
      specialties: ['Dogs', 'Cats', 'Senior Pets', 'Puppies']
    },
    {
      id: '2',
      name: 'Kavya Reddy',
      location: 'Bangalore',
      rating: 4.9,
      reviewCount: 31,
      description: 'Veterinary student who absolutely loves animals. I have experience with all types of pets and can provide medical care if needed.',
      availability: ['Weekdays', 'Mornings'],
      specialties: ['All Pets', 'Medical Care', 'Training']
    },
    {
      id: '3',
      name: 'Amit Kumar',
      location: 'Delhi',
      rating: 4.7,
      reviewCount: 18,
      description: 'Retired teacher who has always loved animals. I have lots of time and patience to give your pets the love they deserve.',
      availability: ['All Days', 'Flexible'],
      specialties: ['Senior Pets', 'Dogs', 'Cats']
    }
  ];

  const handleSearchClick = (city: string) => {
    console.log('Search clicked for city:', city);
    // In a real app, this would navigate to listings filtered by city
  };

  const handleGetStartedClick = () => {
    setIsLoginModalOpen(true);
  };

  const handleContactClick = (id: string, type: 'request' | 'sitter') => {
    console.log(`Contact clicked for ${type}:`, id);
    // In a real app, this would open a contact modal or navigate to contact page
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onLoginClick={() => setIsLoginModalOpen(true)}
        onSignupClick={() => setIsLoginModalOpen(true)}
      />
      
      <HeroSection 
        onSearchClick={handleSearchClick}
        onGetStartedClick={handleGetStartedClick}
      />
      
      <HowItWorksSection />
      
      {/* Featured Requests Section */}
      <section id="find-sitters" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Recent Pet Care Requests
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Help pet owners in your area and make new furry friends
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {mockRequests.map((request) => (
              <PetRequestCard
                key={request.id}
                {...request}
                onContactClick={(id) => handleContactClick(id, 'request')}
              />
            ))}
          </div>
          
          <div className="text-center">
            <Button size="lg" variant="outline" data-testid="button-view-all-requests">
              View All Requests
            </Button>
          </div>
        </div>
      </section>
      
      {/* Featured Sitters Section */}
      <section id="become-sitter" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Trusted Pet Sitters Near You
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Connect with experienced pet lovers who will treat your pets like family
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {mockSitters.map((sitter) => (
              <SitterProfileCard
                key={sitter.id}
                {...sitter}
                onContactClick={(id) => handleContactClick(id, 'sitter')}
              />
            ))}
          </div>
          
          <div className="text-center">
            <Button size="lg" variant="outline" data-testid="button-view-all-sitters">
              View All Sitters
            </Button>
          </div>
        </div>
      </section>
      
      <Footer />
      
      <LoginModal 
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={(userType) => {
          console.log('Login successful for user type:', userType);
          setIsLoginModalOpen(false);
        }}
      />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
