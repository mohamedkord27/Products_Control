import Button from "./Button";
import Modal from "./Modal";

interface IProps {
  isOpen: boolean;
  close: () => void;
  remove: () => void;
  title?: string;
  description?: string;
}

const ConfirmModal = ({ isOpen, close, remove, title = "Are you sure you want to remove this product from your Store?", description = "Deleting this product will remove it permanently from your inventory, and this action cannot be undone." }: IProps) => {
  return (
    <Modal isOpen={isOpen} close={close} title={title}>
      <p className="text-gray-500 text-sm leading-6">
        {description}
      </p>
      <div className="flex items-center space-x-3 mt-4">
        <Button className="bg-[#c2344d] hover:bg-red-800" onClick={remove}>
          Yes, Remove
        </Button>
        <Button
          className="bg-[#7a7677] hover:bg-gray-600"
          onClick={close}
        >
          Cancel
        </Button>
      </div>
    </Modal>
  );
};

export default ConfirmModal;
