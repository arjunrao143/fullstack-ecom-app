import User from '../models/User.js';

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    res.json({
      _id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone || '',
      image: user.image || '',
      role: user.role,
      shippingAddresses: user.shippingAddresses,
      preferences: user.preferences,
      createdAt: user.createdAt,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update user profile (name, email, phone)
// @route   PUT /api/users/profile
// @access  Private
export const updateUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.firstName = req.body.firstName || user.firstName;
    user.lastName  = req.body.lastName  !== undefined ? req.body.lastName  : user.lastName;
    user.email     = req.body.email     || user.email;
    user.phone     = req.body.phone     !== undefined ? req.body.phone     : user.phone;
    user.image     = req.body.image     || user.image;

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      firstName: updatedUser.firstName,
      lastName: updatedUser.lastName,
      email: updatedUser.email,
      phone: updatedUser.phone || '',
      image: updatedUser.image || '',
      role: updatedUser.role,
      preferences: updatedUser.preferences,
      token: updatedUser.generateToken(),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update user preferences (notifications, privacy, appearance)
// @route   PUT /api/users/preferences
// @access  Private
export const updatePreferences = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const { theme, language, currency, notifications, privacy } = req.body;

    if (!user.preferences) user.preferences = {};

    if (theme)        user.preferences.theme    = theme;
    if (language)     user.preferences.language = language;
    if (currency)     user.preferences.currency = currency;

    if (notifications) {
      user.preferences.notifications = {
        ...user.preferences.notifications,
        ...notifications,
      };
    }

    if (privacy) {
      user.preferences.privacy = {
        ...user.preferences.privacy,
        ...privacy,
      };
    }

    user.markModified('preferences');
    await user.save();

    res.json({ message: 'Preferences updated', preferences: user.preferences });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Change password
// @route   PUT /api/users/change-password
// @access  Private
export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword)
      return res.status(400).json({ message: 'Please provide current and new password' });

    if (newPassword.length < 6)
      return res.status(400).json({ message: 'New password must be at least 6 characters' });

    const user = await User.findById(req.user._id).select('+password');
    if (!user) return res.status(404).json({ message: 'User not found' });

    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) return res.status(401).json({ message: 'Current password is incorrect' });

    user.password = newPassword;
    await user.save();

    res.json({ message: 'Password changed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete account
// @route   DELETE /api/users/profile
// @access  Private
export const deleteAccount = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    await User.findByIdAndDelete(req.user._id);
    res.json({ message: 'Account deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add shipping address
// @route   POST /api/users/addresses
// @access  Private
export const addShippingAddress = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const { street, city, state, zipCode, country, isDefault } = req.body;

    if (isDefault) {
      user.shippingAddresses.forEach((addr) => { addr.isDefault = false; });
    }

    user.shippingAddresses.push({ street, city, state, zipCode, country, isDefault });
    await user.save();
    res.status(201).json(user.shippingAddresses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update shipping address
// @route   PUT /api/users/addresses/:addressId
// @access  Private
export const updateShippingAddress = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const address = user.shippingAddresses.id(req.params.addressId);
    if (!address) return res.status(404).json({ message: 'Address not found' });

    Object.assign(address, req.body);

    if (req.body.isDefault) {
      user.shippingAddresses.forEach((addr) => {
        if (addr._id.toString() !== req.params.addressId) addr.isDefault = false;
      });
    }

    await user.save();
    res.json(user.shippingAddresses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete shipping address
// @route   DELETE /api/users/addresses/:addressId
// @access  Private
export const deleteShippingAddress = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.shippingAddresses = user.shippingAddresses.filter(
      (addr) => addr._id.toString() !== req.params.addressId
    );

    await user.save();
    res.json({ message: 'Address removed', addresses: user.shippingAddresses });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
