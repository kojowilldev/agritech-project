const userService = require('../services/userService');

async function registerUser(req, res) {
    try {
        const {fullName, phoneNumber, role } = req.body;

        if (!fullName || !phoneNumber){
            return res.status(400).json({
                success: false,
                message: 'Name and phone Number are required.'
            });
        }
        const user = await userService.createUser(fullName, phoneNumber, role);
        return res.status(201).json({ success: true, data: user });
    } catch (error) {
        return res.status(500).json({ success: false, error: error.message });
    }
}

module.exports = {
    registerUser,
};
