import React from 'react'
import LogementList from '../components/LogementList';

export default function page() {
   return (
    <main className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Nos logements
      </h1>

      <LogementList />
    </main>
  );                        
}
