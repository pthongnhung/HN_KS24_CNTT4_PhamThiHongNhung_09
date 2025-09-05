import React, { useState, useEffect } from "react";
import { Vocabulary } from "../types/vocabulary";
import {BadgePlus} from "lucide-react"
interface Props {
  onSubmit: (vocab: Vocabulary) => void;
  editing?: Vocabulary | null;
  onCancelEdit?: () => void;
  existingEnglishWords: string[];
}

const VocabularyForm: React.FC<Props> = ({
  onSubmit,
  editing,
  onCancelEdit,
  existingEnglishWords,
}) => {
  const [english, setEnglish] = useState("");
  const [vietnamese, setVietnamese] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editing) {
      setEnglish(editing.english);
      setVietnamese(editing.vietnamese);
    }
  }, [editing]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!english.trim() || !vietnamese.trim()) {
      return setError("Không được để trống!");
    }

    if (
      existingEnglishWords.includes(english.toLowerCase()) &&
      (!editing || editing.english.toLowerCase() !== english.toLowerCase())
    ) {
      return setError("Từ tiếng Anh đã tồn tại!");
    }

    onSubmit({
      id: editing ? editing.id : crypto.randomUUID(),
      english,
      vietnamese,
    });
    setEnglish("");
    setVietnamese("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="">
        <h2 className="text-green-700 font-semibold text-2xl flex gap-4 mt-5 justify-start">
          {" "}
          <BadgePlus /> {editing ? "Cập nhật từ vựng" : "Thêm từ mới"}
        </h2>
      </div>
      <div className="flex gap-5 mt-4 ">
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
        <button className="bg-green-800 text-white font-semibold p-4 rounded-[4px]"  type="submit">
          {editing ? "Cập nhật" : "Thêm"}{" "}
        </button>
        {editing && <button onClick={onCancelEdit}>Hủy</button>}
          </div>
          {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
};

export default VocabularyForm;
