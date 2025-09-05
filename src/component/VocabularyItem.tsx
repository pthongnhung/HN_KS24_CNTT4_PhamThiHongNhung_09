import React from 'react';
import { Vocabulary } from '../types/vocabulary';

interface Props {
  vocab: Vocabulary;
  onDelete: (vocab: Vocabulary) => void;
  onEdit: (vocab: Vocabulary) => void;
}

const VocabularyItem: React.FC<Props> = ({ vocab, onDelete, onEdit }) => {
  return (
    <div className="flex gap-2 mt-5">
      <strong>{vocab.english}</strong> - {vocab.vietnamese}
      <button
        onClick={() => onEdit(vocab)}
        className="bg-blue-500 p-2 rounded-[5px] text-white h-[30px] text-center"
      >
        Sửa
      </button>
      <button
        onClick={() => onDelete(vocab)}
        className="bg-red-500 p-2 rounded-[5px] text-white h-[30px]  text-center"
      >
        Xóa
      </button>
    </div>
  );
};

export default VocabularyItem;