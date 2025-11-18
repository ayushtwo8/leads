import Client from "../models/Client.js";
// get all clients
export const getAllClients = async (req, res) => {
    try {
        const clients = await Client.find().sort({ createdAt: -1 });
        res.json({ success: true, data: clients });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error instanceof Error ? error.message : 'Unknown error'
        });
    }
};
// add new client
export const addClient = async (req, res) => {
    try {
        const { name, description, designation } = req.body;
        // Cloudinary URL is automatically available in req.file.path
        const image = req.file ? req.file.path : '';
        if (!name || !description || !designation || !image) {
            res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
            return;
        }
        const client = await Client.create({ name, description, designation, image });
        res.status(201).json({ success: true, data: client });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error instanceof Error ? error.message : 'Unknown error'
        });
    }
};
//# sourceMappingURL=clientController.js.map