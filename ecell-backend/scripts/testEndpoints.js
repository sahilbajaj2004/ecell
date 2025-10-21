const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

async function testEndpoints() {
    console.log('🧪 Testing API Endpoints...\n');

    try {
        // Test Blogs
        console.log('📝 Testing Blogs Endpoint...');
        const blogsResponse = await axios.get(`${BASE_URL}/blogs`);
        const blogs = blogsResponse.data;
        console.log(`✅ Found ${blogs.length} blogs`);
        if (blogs.length > 0) {
            console.log(`   First blog: "${blogs[0].title}"`);
        }

        // Test Events
        console.log('\n📅 Testing Events Endpoint...');
        const eventsResponse = await axios.get(`${BASE_URL}/events`);
        const events = eventsResponse.data;
        console.log(`✅ Found ${events.length} events`);
        if (events.length > 0) {
            console.log(`   First event: "${events[0].title}"`);
        }

        // Test All Media
        console.log('\n📸 Testing Media Endpoint...');
        const allMediaResponse = await axios.get(`${BASE_URL}/media`);
        const allMedia = allMediaResponse.data;
        const photos = allMedia.filter(m => m.type === 'photo');
        const videos = allMedia.filter(m => m.type === 'video');
        console.log(`✅ Found ${allMedia.length} total media items`);
        console.log(`   - ${photos.length} photos`);
        console.log(`   - ${videos.length} videos`);
        if (photos.length > 0) {
            console.log(`   First photo: "${photos[0].title}"`);
        }
        if (videos.length > 0) {
            console.log(`   First video: "${videos[0].title}"`);
        }

        // Summary
        console.log('\n' + '='.repeat(50));
        console.log('🎉 All API Endpoints Working Successfully!');
        console.log('='.repeat(50));
        console.log('\n📊 Summary:');
        console.log(`   - Blogs: ${blogs.length}`);
        console.log(`   - Events: ${events.length}`);
        console.log(`   - Photos: ${photos.length}`);
        console.log(`   - Videos: ${videos.length}`);
        console.log('\n✨ Frontend URLs:');
        console.log('   - Home: http://localhost:3001');
        console.log('   - Blogs: http://localhost:3001/blogs');
        console.log('   - Events: http://localhost:3001/events');
        console.log('   - Photos: http://localhost:3001/photos');
        console.log('   - Videos: http://localhost:3001/videos');
        console.log('   - Admin Login: http://localhost:3001/admin/login');
        console.log('\n📝 Admin Credentials (from ADMIN_CREDENTIALS.md):');
        console.log('   Email: admin@ecell.com');
        console.log('   Password: Admin@123');

    } catch (error) {
        console.error('\n❌ Error testing endpoints:', error.message);
        console.log('\n💡 Make sure the backend server is running on port 5000');
        process.exit(1);
    }
}

testEndpoints();
