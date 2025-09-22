import { Search, Users, Heart } from 'lucide-react';

export default function HowItWorksSection() {
  const steps = [
    {
      icon: Search,
      title: "Find Pet Sitters",
      description: "Search for verified pet lovers in your city who are passionate about caring for animals",
      color: "text-pet-primary"
    },
    {
      icon: Users,
      title: "Connect & Meet",
      description: "Chat with potential sitters, meet them in person, and ensure they're the perfect match for your pet",
      color: "text-pet-secondary"
    },
    {
      icon: Heart,
      title: "Free Pet Care",
      description: "Enjoy peace of mind knowing your pet is loved and cared for by genuine animal lovers - at no cost",
      color: "text-pet-success"
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            How ThePetNest Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Connecting pet owners with loving pet sitters across India in three simple steps
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div key={index} className="text-center group hover-elevate rounded-xl p-6" data-testid={`step-${index + 1}`}>
                <div className="mb-6">
                  <div className={`w-16 h-16 mx-auto rounded-full bg-card border border-card-border flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className={`w-8 h-8 ${step.color}`} />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
                <div className="mt-4 text-sm font-medium text-primary">
                  Step {index + 1}
                </div>
              </div>
            );
          })}
        </div>

        {/* Trust Badges */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-card rounded-lg border border-card-border" data-testid="trust-free">
            <div className="text-2xl font-bold text-pet-success mb-2">100%</div>
            <div className="text-sm text-muted-foreground">Free Platform</div>
          </div>
          <div className="text-center p-6 bg-card rounded-lg border border-card-border" data-testid="trust-cities">
            <div className="text-2xl font-bold text-pet-primary mb-2">50+</div>
            <div className="text-sm text-muted-foreground">Indian Cities</div>
          </div>
          <div className="text-center p-6 bg-card rounded-lg border border-card-border" data-testid="trust-sitters">
            <div className="text-2xl font-bold text-pet-secondary mb-2">1000+</div>
            <div className="text-sm text-muted-foreground">Pet Lovers</div>
          </div>
          <div className="text-center p-6 bg-card rounded-lg border border-card-border" data-testid="trust-matches">
            <div className="text-2xl font-bold text-pet-accent mb-2">5000+</div>
            <div className="text-sm text-muted-foreground">Happy Matches</div>
          </div>
        </div>
      </div>
    </section>
  );
}