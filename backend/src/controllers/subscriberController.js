import Subscriber from '../models/Subscriber.js';

// @desc    Subscribe to newsletter
// @route   POST /api/subscribers
// @access  Public
export const subscribe = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    // Check if already subscribed
    const existingSubscriber = await Subscriber.findOne({ email });

    if (existingSubscriber) {
      if (!existingSubscriber.isActive) {
        existingSubscriber.isActive = true;
        await existingSubscriber.save();
        return res.status(200).json({ message: 'Welcome back! You have successfully resubscribed.' });
      } else {
        return res.status(400).json({ message: 'You are already subscribed to our newsletter.' });
      }
    }

    const subscriber = await Subscriber.create({ email });

    res.status(201).json({
      _id: subscriber._id,
      email: subscriber.email,
      message: 'Thank you for subscribing to our newsletter!',
    });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Unsubscribe from newsletter
// @route   POST /api/subscribers/unsubscribe
// @access  Public
export const unsubscribe = async (req, res) => {
  try {
    const { email } = req.body;

    const subscriber = await Subscriber.findOne({ email });

    if (subscriber) {
      subscriber.isActive = false;
      await subscriber.save();
      res.json({ message: 'You have been unsubscribed successfully.' });
    } else {
      res.status(404).json({ message: 'Subscriber not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};
