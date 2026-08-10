import { useState } from 'react';
import { useOrderStore } from '@/app/store/orderStore';

export const usePersonManager = () => {
  const persons = useOrderStore((state) => state.persons);
  const selectedPerson = useOrderStore((state) => state.selectedPerson);
  const addPerson = useOrderStore((state) => state.addPerson);
  const setSelectedPerson = useOrderStore((state) => state.setSelectedPerson);

  const [newPersonName, setNewPersonName] = useState('');

  const handleAddPerson = () => {
    if (newPersonName.trim()) {
      addPerson(newPersonName);
      setNewPersonName('');
    }
  };

  return {
    persons,
    selectedPerson,
    newPersonName,
    setNewPersonName,
    handleAddPerson,
    setSelectedPerson,
  };
};
