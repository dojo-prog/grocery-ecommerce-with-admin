export const getUserAddresses = async (req, res) => {
  const user = req.user;

  try {
    res.status(200).json({ success: true, addresses: user.addresses });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("getUserAddresses controller error:", error);
  }
};

export const createAddress = async (req, res) => {
  const user = req.user;
  const { address } = req.body;

  if (Object.values(address).some((v) => v == null))
    return res.status(400).json({ message: "Incomplete field passed." });

  try {
    user.addresses.push(address);
    await user.save();

    res.status(200).json({
      success: true,
      message: "Address added",
      addresses: user.addresses,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("createAddress controller error:", error);
  }
};

export const deleteAddress = async (req, res) => {
  const user = req.user;
  const { id } = req.params;

  if (!id) return res.status(400).json({ message: "No address ID provided" });

  try {
    user.addresses = user.addresses.filter((a) => a._id.toString() !== id);
    await user.save();

    res.status(200).json({ success: true, message: "Address removed" });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("deleteAddress controller error:", error);
  }
};
