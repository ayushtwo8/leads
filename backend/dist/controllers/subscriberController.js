import Subscriber from "../models/Subscriber.js";
// get all subscribers
export const getAllSubscribers = async (req, res) => {
    try {
        const subscribers = await Subscriber.find().sort({ createdAt: -1 });
        res.json({ success: true, data: subscribers });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error instanceof Error ? error.message : "Unknown error",
        });
    }
};
// add subscriber
export const addSubscriber = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            res.status(400).json({
                success: false,
                message: "Email is required",
            });
            return;
        }
        // check if already subscribed
        const existing = await Subscriber.findOne({ email });
        if (existing) {
            res.status(400).json({
                success: false,
                message: "Email already subscribed",
            });
            return;
        }
        const subscriber = await Subscriber.create({ email });
        res.status(201).json({
            success: true,
            message: "Subscribed successfully",
            data: subscriber,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error instanceof Error ? error.message : "Unknown error",
        });
    }
};
//# sourceMappingURL=subscriberController.js.map