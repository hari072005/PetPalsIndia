import SitterProfileCard from '../SitterProfileCard';

export default function SitterProfileCardExample() {
  //todo: remove mock functionality
  const mockSitter = {
    id: '1',
    name: 'Rahul Mehta',
    location: 'Mumbai',
    rating: 4.8,
    reviewCount: 23,
    description: 'I am a passionate animal lover with 3 years of experience caring for dogs and cats. I work from home so I can provide constant attention and care.',
    availability: ['Weekends', 'Evenings'],
    specialties: ['Dogs', 'Cats', 'Senior Pets', 'Puppies']
  };

  return (
    <div className="max-w-sm">
      <SitterProfileCard 
        {...mockSitter}
        onContactClick={(id) => console.log('Contact clicked for sitter:', id)}
      />
    </div>
  );
}