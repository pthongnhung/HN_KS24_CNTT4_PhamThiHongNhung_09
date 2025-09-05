import React, { useState, useEffect } from 'react';
import { Vocabulary } from './types/vocabulary';
import VocabularyForm from '../src/component/VocabularyForm';
import VocabularyList from "../src/component/VocabularyList";
import ModalConfirm from "../src/component/ModalConfirm";

import { getVocabularies, saveVocabularies } from './utils/localStorage';
import { BookOpenText } from 'lucide-react';

const App: React.FC = () => {
  const [vocabularies, setVocabularies] = useState<Vocabulary[]>([]);
  const [vocabToDelete, setVocabToDelete] = useState<Vocabulary | null>(null);
  const [editingVocab, setEditingVocab] = useState<Vocabulary | null>(null);

  useEffect(() => {
    setVocabularies(getVocabularies());
  }, []);

  const handleAddOrUpdate = (vocab: Vocabulary) => {
    setVocabularies(prev => {
      const updated = editingVocab
        ? prev.map(v => (v.id === vocab.id ? vocab : v))
        : [...prev, vocab];
      saveVocabularies(updated);
      return updated;
    });
    setEditingVocab(null);
  };

  const handleDelete = () => {
    if (!vocabToDelete) return;
    const updated = vocabularies.filter(v => v.id !== vocabToDelete.id);
    setVocabularies(updated);
    saveVocabularies(updated);
    setVocabToDelete(null);
  };

  return (
    <div className="container  bg-gray-100 flex justify-center items-center h-screen w-screen h-screen">
      <div className="bg-white w-[1000px] h-[500px] p-5 rounded-2xl">
        <div>
          <h1 className="bg-green-700 h-[80px] text-2xl font-semibold rounded-2xl p-5 flex justify-center items-center text-white gap-4 font-semibold ">
            {" "}
            <BookOpenText size={35}/> Quản lý từ vựng
          </h1>
        </div>
        <VocabularyForm
          onSubmit={handleAddOrUpdate}
          editing={editingVocab}
          onCancelEdit={() => setEditingVocab(null)}
          existingEnglishWords={vocabularies.map((v) =>
            v.english.toLowerCase()
          )}
        />
        <VocabularyList
          vocabularies={vocabularies}
          onDelete={setVocabToDelete}
          onEdit={setEditingVocab}
        />
  
        <ModalConfirm
          visible={!!vocabToDelete}
          onConfirm={handleDelete}
          onCancel={() => setVocabToDelete(null)}
        />
      </div>
    </div>
  );
};

export default App;