import React from 'react';
import TutorCard from './components/TutorCard';

function App() {
  const sampleTutors = [
    { id: 1, name: 'Maria Santos', subject: 'Calculus & Algebra', rating: '4.9', rate: 250 },
    { id: 2, name: 'Juan Dela Cruz', subject: 'Web Development', rating: '4.8', rate: 300 },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">TutorHub — Find Your Peer Tutor</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {sampleTutors.map((tutor) => (
          <TutorCard
            key={tutor.id}
            {...tutor}
            onBook={() => alert(`Booking requested with ${tutor.name}`)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
