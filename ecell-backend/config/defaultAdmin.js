const User = require('../models/User');

// Default Admin Credentials
const DEFAULT_ADMIN = {
    name: 'E-Cell Admin',
    email: 'admin@ecell.com',
    password: 'ECell@Admin2025!', // Strong default password
    role: 'admin'
};

// Initialize default admin if not exists
const initializeDefaultAdmin = async () => {
    try {
        const existingAdmin = await User.findOne({ email: DEFAULT_ADMIN.email });

        if (!existingAdmin) {
            const admin = new User(DEFAULT_ADMIN);
            await admin.save();
            console.log('✅ Default admin created successfully');
            console.log('📧 Email:', DEFAULT_ADMIN.email);
            console.log('🔑 Password:', DEFAULT_ADMIN.password);
            console.log('⚠️  Please change this password after first login!');
        } else {
            console.log('✅ Default admin already exists');
        }
    } catch (error) {
        console.error('❌ Error creating default admin:', error.message);
    }
};

module.exports = { initializeDefaultAdmin, DEFAULT_ADMIN };
