import React from 'react';

interface Props {
  visible: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const ModalConfirm: React.FC<Props> = ({ visible, onConfirm, onCancel }) => {
  if (!visible) return null;
  return (
    <div className="modal-backdrop">
      <div className="modal bg-amber-100 p-4 rounded-2xl w-[300px] ">
        <p>Bạn có chắc chắn muốn xóa?</p>
        <div className='flex gap-3'>
          <button
            onClick={onConfirm}
            className="bg-blue-300 text-white rounded-[5px] p-1"
          >
            Xóa
          </button>
          <button
            onClick={onCancel}
            className="bg-red-300 text-white rounded-[5px] p-1"
          >
            Hủy
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalConfirm;