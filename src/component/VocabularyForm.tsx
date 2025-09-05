import React, { useState, useEffect } from "react";
import { Vocabulary } from "../types/vocabulary";
import { BadgePlus } from "lucide-react";

interface Props {
  onSubmit: (vocab: Vocabulary) => void;
  editing?: Vocabulary | null;
  onCancelEdit?: () => void;
  existingEnglishWords: string[];
}

function VocabularyForm({
  onSubmit,
  editing,
  onCancelEdit,
  existingEnglishWords,
}: Props) {
  const [english, setEnglish] = useState("");
  const [vietnamese, setVietnamese] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editing) {
      setEnglish(editing.english);
      setVietnamese(editing.vietnamese);
    } else {
      // khi thoát edit -> reset
      setEnglish("");
      setVietnamese("");
      setError("");
    }
  }, [editing]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const en = english.trim();
    const vi = vietnamese.trim();

    if (!en || !vi) {
      setError("Không được để trống!");
      return;
    }

    const lower = en.toLowerCase();
    const isDuplicate =
      existingEnglishWords.includes(lower) &&
      (!editing || editing.english.toLowerCase() !== lower);

    if (isDuplicate) {
      setError("Từ tiếng Anh đã tồn tại!");
      return;
    }

    onSubmit({
      id: editing ? editing.id : crypto.randomUUID(),
      english: en,
      vietnamese: vi,
    });

    setEnglish("");
    setVietnamese("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <h2 className="text-green-700 font-semibold text-2xl flex gap-4 mt-5 justify-start">
          <BadgePlus />
          {editing ? "Cập nhật từ vựng" : "Thêm từ mới"}
        </h2>
      </div>

      <div className="flex gap-5 mt-4">
        <input
          value={english}
          onChange={(e) => setEnglish(e.target.value)}
          placeholder="English"
          className="border rounded-[4px] border-gray-200 w-[400px] p-4"
        />
        <input
          value={vietnamese}
          onChange={(e) => setVietnamese(e.target.value)}
          placeholder="Tiếng Việt"
          className="border rounded-[4px] border-gray-200 w-[400px] p-4"
        />

        <button
          className="bg-green-800 text-white font-semibold p-4 rounded-[4px]"
          type="submit"
        >
          {editing ? "Cập nhật" : "Thêm"}
        </button>

        {editing && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="p-4 rounded-[4px] border border-gray-300"
          >
            Hủy
          </button>
        )}
      </div>

      {error && <p className="text-red-500 mt-2">{error}</p>}
    </form>
  );
}

export default VocabularyForm;
