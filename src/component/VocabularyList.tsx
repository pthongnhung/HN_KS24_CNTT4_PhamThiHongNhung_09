import React from "react";
import { Vocabulary } from "../types/vocabulary";
import VocabularyItem from "./VocabularyItem";

interface Props {
  vocabularies: Vocabulary[];
  onDelete: (v: Vocabulary) => void;
  onEdit: (v: Vocabulary) => void;
}

function VocabularyList({ vocabularies, onDelete, onEdit }: Props) {
  return (
    <div>
      {vocabularies.length === 0 ? (
        <p className="text-red-500">Không có từ vựng nào</p>
      ) : (
        vocabularies.map((v) => (
          <VocabularyItem
            key={v.id}
            vocab={v}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))
      )}
    </div>
  );
}

export default VocabularyList;
