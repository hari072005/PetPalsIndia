import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Calendar, Clock } from 'lucide-react';

interface PetRequestCardProps {
  id: string;
  petType: string;
  location: string;
  startDate: string;
  endDate: string;
  notes: string;
  ownerName: string;
  postedDate: string;
  onContactClick?: (id: string) => void;
}

export default function PetRequestCard({
  id,
  petType,
  location,
  startDate,
  endDate,
  notes,
  ownerName,
  postedDate,
  onContactClick
}: PetRequestCardProps) {
  const handleContactClick = () => {
    console.log('Contact clicked for request:', id);
    onContactClick?.(id);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const getDaysDifference = (start: string, end: string) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <Card className="hover-elevate transition-all duration-300 h-full" data-testid={`pet-request-${id}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary" className="text-xs" data-testid={`pet-type-${petType.toLowerCase()}`}>
                {petType}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {getDaysDifference(startDate, endDate)} days
              </Badge>
            </div>
            <h3 className="font-semibold text-foreground text-lg" data-testid="owner-name">
              Care needed by {ownerName}
            </h3>
          </div>
        </div>
      </CardHeader>

      <CardContent className="py-0">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 text-pet-primary" />
            <span data-testid="location">{location}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4 text-pet-secondary" />
            <span data-testid="dates">
              {formatDate(startDate)} - {formatDate(endDate)}
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4 text-pet-accent" />
            <span data-testid="posted-date">Posted {postedDate}</span>
          </div>

          {notes && (
            <p className="text-sm text-muted-foreground mt-3 leading-relaxed" data-testid="notes">
              {notes.length > 100 ? `${notes.substring(0, 100)}...` : notes}
            </p>
          )}
        </div>
      </CardContent>

      <CardFooter className="pt-4">
        <Button 
          className="w-full" 
          onClick={handleContactClick}
          data-testid="button-contact"
        >
          Contact Owner
        </Button>
      </CardFooter>
    </Card>
  );
}