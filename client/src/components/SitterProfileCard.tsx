import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { MapPin, Star, Heart } from 'lucide-react';

interface SitterProfileCardProps {
  id: string;
  name: string;
  location: string;
  rating: number;
  reviewCount: number;
  description: string;
  availability: string[];
  specialties: string[];
  onContactClick?: (id: string) => void;
}

export default function SitterProfileCard({
  id,
  name,
  location,
  rating,
  reviewCount,
  description,
  availability,
  specialties,
  onContactClick
}: SitterProfileCardProps) {
  const handleContactClick = () => {
    console.log('Contact clicked for sitter:', id);
    onContactClick?.(id);
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <Card className="hover-elevate transition-all duration-300 h-full" data-testid={`sitter-profile-${id}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start gap-3">
          <Avatar className="w-12 h-12">
            <AvatarFallback className="bg-pet-primary text-primary-foreground font-semibold">
              {getInitials(name)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h3 className="font-semibold text-foreground text-lg" data-testid="sitter-name">
              {name}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-pet-secondary text-pet-secondary" />
                <span className="text-sm font-medium" data-testid="rating">{rating}</span>
                <span className="text-sm text-muted-foreground" data-testid="review-count">
                  ({reviewCount} reviews)
                </span>
              </div>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="py-0">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 text-pet-primary" />
            <span data-testid="location">{location}</span>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed" data-testid="description">
            {description.length > 120 ? `${description.substring(0, 120)}...` : description}
          </p>

          {specialties.length > 0 && (
            <div className="flex flex-wrap gap-2" data-testid="specialties">
              {specialties.slice(0, 3).map((specialty, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {specialty}
                </Badge>
              ))}
              {specialties.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{specialties.length - 3} more
                </Badge>
              )}
            </div>
          )}

          <div className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 bg-pet-success rounded-full"></div>
            <span className="text-muted-foreground" data-testid="availability">
              Available {availability.join(', ')}
            </span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-4">
        <Button 
          className="w-full" 
          onClick={handleContactClick}
          data-testid="button-contact"
        >
          <Heart className="w-4 h-4 mr-2" />
          Contact Sitter
        </Button>
      </CardFooter>
    </Card>
  );
}