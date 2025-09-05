import React from "react";

interface Props {
  visible: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

function ModalConfirm({ visible, onConfirm, onCancel }: Props) {
  if (!visible) return null;

  return (
    <div className="modal-backdrop fixed inset-0 flex items-center justify-center">
      <div className="modal bg-amber-100 p-4 rounded-2xl w-[300px] shadow-lg">
        <p className="mb-4">Bạn có chắc chắn muốn xóa?</p>
        <div className="flex gap-3 justify-end">
          <button
            type="button"
            onClick={onConfirm}
            className="bg-blue-500 text-white rounded-[5px] px-3 py-1"
          >
            Xóa
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="bg-red-500 text-white rounded-[5px] px-3 py-1"
          >
            Hủy
          </button>
        </div>
      </div>
    </div>
  );
}

export default ModalConfirm;
