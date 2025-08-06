import User from '../models/User.js';
import bcrypt from 'bcrypt';

export const getUsers = async (req, res) => {
    try {
        const users = await User.find();
        return res.status(200).json(users);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

export const getUserById = async (req, res) => {
    const { id } = req.params;

    try {
        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({ message: "User not found"});
        }

        const { password, ...userDetails } = user._doc;
        return res.status(200).json(userDetails);
    }
    catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

// Hash a password
async function hashPassword(plainPassword) {
    const saltRounds = 10;
    const hash = await bcrypt.hash(plainPassword, saltRounds);
    return hash;
}

export const updateUser = async (req, res) => {
    const { id } = req.params;
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
        return res.status(400).json({ message: 'All fields are required' });
    }
    try {
        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        if (req.user.id !== id && !req.user.isAdmin) {
            return res.status(403).json({ message: 'You are not allowed to update this user' });
        }
        const hashedPassword = await hashPassword(password);
        user.username = username;
        user.email = email;
        user.password = hashedPassword;
        const updatedUser = await user.save();
        const { password: userPassword, ...others } = updatedUser._doc;
        res.status(200).json(others);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        if (req.user.id !== id && !req.user.isAdmin) {
            return res.status(403).json({ message: 'You are not allowed to delete this user' });
        }
        await User.findByIdAndDelete(id);
        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};