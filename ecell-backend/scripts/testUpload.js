const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');

const API_URL = 'http://localhost:5000/api';

// Test credentials (use your admin credentials)
const ADMIN_EMAIL = 'admin@ecell.com';
const ADMIN_PASSWORD = 'Admin@123';

let adminToken = '';

// Login to get admin token
async function login() {
    try {
        console.log('🔐 Logging in as admin...');
        const response = await axios.post(`${API_URL}/auth/login`, {
            email: ADMIN_EMAIL,
            password: ADMIN_PASSWORD
        });
        adminToken = response.data.token;
        console.log('✅ Login successful!');
        return true;
    } catch (error) {
        console.error('❌ Login failed:', error.response?.data?.message || error.message);
        return false;
    }
}

// Test single file upload
async function testSingleUpload() {
    try {
        console.log('\n📤 Testing single file upload...');

        // Create a test file
        const testFilePath = path.join(__dirname, 'test-image.txt');
        fs.writeFileSync(testFilePath, 'This is a test file for upload testing');

        const formData = new FormData();
        formData.append('file', fs.createReadStream(testFilePath));
        formData.append('uploadType', 'blog');

        const response = await axios.post(`${API_URL}/upload/single`, formData, {
            headers: {
                ...formData.getHeaders(),
                'Authorization': `Bearer ${adminToken}`
            }
        });

        console.log('✅ Single file upload successful!');
        console.log('   File URL:', response.data.file.url);
        console.log('   File name:', response.data.file.filename);

        // Clean up test file
        fs.unlinkSync(testFilePath);

        return response.data.file.url;
    } catch (error) {
        console.error('❌ Single file upload failed:', error.response?.data?.message || error.message);
        return null;
    }
}

// Test file deletion
async function testFileDelete(fileUrl) {
    try {
        console.log('\n🗑️  Testing file deletion...');

        const response = await axios.delete(`${API_URL}/upload/delete`, {
            headers: {
                'Authorization': `Bearer ${adminToken}`,
                'Content-Type': 'application/json'
            },
            data: {
                fileUrl: fileUrl
            }
        });

        console.log('✅ File deletion successful!');
        return true;
    } catch (error) {
        console.error('❌ File deletion failed:', error.response?.data?.message || error.message);
        return false;
    }
}

// Test file serving
async function testFileServing(fileUrl) {
    try {
        console.log('\n🌐 Testing file serving...');

        const fullUrl = `http://localhost:5000${fileUrl}`;
        const response = await axios.get(fullUrl);

        console.log('✅ File serving works!');
        console.log('   Status:', response.status);
        return true;
    } catch (error) {
        console.error('❌ File serving failed:', error.response?.status || error.message);
        return false;
    }
}

// Main test runner
async function runTests() {
    console.log('🚀 Starting Upload System Tests\n');
    console.log('=================================\n');

    // Step 1: Login
    const loginSuccess = await login();
    if (!loginSuccess) {
        console.log('\n❌ Tests aborted - Login failed');
        return;
    }

    // Step 2: Test single upload
    const fileUrl = await testSingleUpload();
    if (!fileUrl) {
        console.log('\n❌ Tests aborted - Upload failed');
        return;
    }

    // Step 3: Test file serving
    await testFileServing(fileUrl);

    // Step 4: Test file deletion
    await testFileDelete(fileUrl);

    console.log('\n=================================');
    console.log('✅ All tests completed!\n');
}

// Run tests
runTests().catch(console.error);
