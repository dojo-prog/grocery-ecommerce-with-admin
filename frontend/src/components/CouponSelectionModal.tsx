import Modal from "./shared/Modal";

interface CouponSelectionModalProps {
  onClose: () => void;
}

const CouponSelectionModal = ({ onClose }: CouponSelectionModalProps) => {
  return (
    <Modal title="Select Coupon" onClose={onClose}>
      <div></div>
    </Modal>
  );
};

export default CouponSelectionModal;
