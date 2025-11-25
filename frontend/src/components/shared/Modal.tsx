import { XIcon } from "lucide-react";
import type { ReactNode } from "react";

interface ModalProps {
  children: ReactNode;
  onClose: () => void;
  title: string;
  backdropStyles?: string;
  modalStyles?: string;
}

const Modal = ({
  children,
  onClose,
  title,
  backdropStyles,
  modalStyles,
}: ModalProps) => {
  const words = title.split(" ");
  const titleStart = words[0];
  const titleRest = words.slice(1).join(" ");

  return (
    <div
      className={`fixed inset-0 bg-black/40 flex items-center justify-center z-150 ${backdropStyles}`}
      onClick={onClose}
    >
      <div
        className={`relative max-w-sm w-full bg-white p-5 rounded-lg ${modalStyles}`}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-2xl font-semibold text-center mb-3">
          {titleStart} <span className="text-primary">{titleRest}</span>
        </h2>

        <div className="absolute top-5 right-5">
          <button
            className="text-gray-500 transition-colors duration-150 hover:text-black cursor-pointer"
            onClick={onClose}
          >
            <XIcon size={17} />
          </button>
        </div>

        {children}
      </div>
    </div>
  );
};

export default Modal;
