import PetRequestCard from '../PetRequestCard';

export default function PetRequestCardExample() {
  //todo: remove mock functionality
  const mockRequest = {
    id: '1',
    petType: 'Dog',
    location: 'Bangalore',
    startDate: '2024-01-15',
    endDate: '2024-01-20',
    notes: 'My golden retriever is very friendly and loves playing. He needs to be walked twice a day and enjoys playing fetch.',
    ownerName: 'Priya Sharma',
    postedDate: '2 days ago'
  };

  return (
    <div className="max-w-sm">
      <PetRequestCard 
        {...mockRequest}
        onContactClick={(id) => console.log('Contact clicked for request:', id)}
      />
    </div>
  );
}