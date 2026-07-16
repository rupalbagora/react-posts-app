import { X } from "lucide-react";

function CardActions({ onDelete }) {
  return (
    <button
      onClick={onDelete}
      className="text-red-500 hover:text-red-700 transition duration-200"
      aria-label="Delete Post"
    >
      <X size={22} strokeWidth={2.5} />
    </button>
  );
}

export default CardActions;
