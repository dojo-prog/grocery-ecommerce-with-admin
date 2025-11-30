import { Loader2Icon, MapPinPlusIcon } from "lucide-react";
import Modal from "./shared/Modal";
import useAddressStore from "../stores/address.store";
import { useEffect, useState, type FormEvent } from "react";
import CustomInput from "./CustomInput";
import useForm from "../hooks/useForm";

const AddressModal = ({ onClose }: { onClose: () => void }) => {
  const {
    fetchUserAddressses,
    addAddress,
    removeAddress,
    addresses,
    loading,
    setSelectedAddress,
  } = useAddressStore();
  const [addModalVisible, setAddModalVisible] = useState<boolean>(false);
  const { formData, handleChange } = useForm({
    region: "",
    province: "",
    city: "",
    barangay: "",
    streetAdd: "",
    zipCode: "",
  });

  useEffect(() => {
    fetchUserAddressses();
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    addAddress(formData, () => {
      setAddModalVisible(false);
    });
  };

  return (
    <Modal title="Select Address" onClose={onClose} modalStyles="max-h-[80%]">
      <div>
        {addresses.length === 0 ? (
          <p className="text-primary text-lg text-center font-medium my-5">
            No saved address.
          </p>
        ) : (
          <div className="my-5 space-y-2">
            {addresses.map((a) => (
              <div
                key={a._id}
                onClick={() => {
                  setSelectedAddress(a);
                  onClose();
                }}
                className="relative w-full p-4 border border-gray-200 shadow rounded-sm transition-transform duration-150 hover:scale-101 cursor-pointer"
              >
                <p className="text-sm">
                  {a.streetAdd}, {a.barangay},
                </p>
                <p className="text-sm">{a.city},</p>
                <p className="text-sm">{a.province},</p>
                <p className="text-sm">{a.region}</p>

                <button
                  className="absolute top-4 right-4 text-primary text-sm cursor-pointer hover:underline"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeAddress(a._id);
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        <button
          className="w-full py-2 bg-primary text-white rounded-sm transition-colors duration-150 hover:bg-primary-dull flex items-center justify-center cursor-pointer"
          onClick={() => setAddModalVisible(true)}
        >
          <MapPinPlusIcon size={20} className="mr-1" />
          Add Address
        </button>
      </div>

      {addModalVisible && (
        <Modal
          title="Add Address"
          onClose={() => setAddModalVisible(false)}
          modalStyles="min-w-sm"
        >
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="flex space-x-2">
              <CustomInput
                label="Region"
                id="region"
                value={formData.region}
                onChange={handleChange}
              />
              <CustomInput
                label="Province"
                id="province"
                value={formData.province}
                onChange={handleChange}
              />
            </div>
            <div className="flex space-x-2">
              <CustomInput
                label="City"
                id="city"
                value={formData.city}
                onChange={handleChange}
              />
              <CustomInput
                label="Barangay"
                id="barangay"
                value={formData.barangay}
                onChange={handleChange}
              />
            </div>
            <CustomInput
              label="Building No. & Street"
              id="streetAdd"
              value={formData.streetAdd}
              onChange={handleChange}
            />
            <CustomInput
              label="Zip Code"
              id="zipCode"
              value={formData.zipCode}
              onChange={handleChange}
              inputStyles="max-w-1/2"
            />

            {addresses.length <= 3 && (
              <button
                type="submit"
                className="w-full bg-primary h-10 p-2 text-white text-sm transition-colors duration-150 hover:bg-primary-dull cursor-pointer mt-4 rounded-sm mx-auto"
                disabled={loading}
              >
                {loading ? (
                  <Loader2Icon className="w-full h-full animate-spin" />
                ) : (
                  "Save Address"
                )}
              </button>
            )}
          </form>
        </Modal>
      )}
    </Modal>
  );
};

export default AddressModal;
