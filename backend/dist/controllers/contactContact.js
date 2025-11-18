import Contact from "../models/Contact.js";
// get all contacts
export const getAllContacts = async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.json({ success: true, data: contacts });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error instanceof Error ? error.message : "Unknown error",
        });
    }
};
// submit contact form
export const submitContact = async (req, res) => {
    try {
        const { fullName, email, mobile, city } = req.body;
        if (!fullName || !email || !mobile || !city) {
            res.status(400).json({
                success: false,
                message: "All fields are required",
            });
            return;
        }
        const contact = await Contact.create({ fullName, email, mobile, city });
        res.status(201).json({
            success: true,
            message: "Contact form submitted successfully",
            data: contact,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error instanceof Error ? error.message : "Unknown error",
        });
    }
};
//# sourceMappingURL=contactContact.js.map