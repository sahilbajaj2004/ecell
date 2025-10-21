const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config({ path: path.join(__dirname, '..', '.env') });

// Import models
const Blog = require('../models/Blog');
const Event = require('../models/Event');
const Media = require('../models/Media');

// Sample data
const sampleBlogs = [
    {
        title: "Getting Started with Entrepreneurship",
        content: `# Introduction to Entrepreneurship

Entrepreneurship is the process of creating, developing, and managing a business venture to make a profit. It involves identifying opportunities, taking calculated risks, and innovating to solve problems.

## Key Principles

1. **Innovation**: Always look for new ways to solve problems
2. **Perseverance**: Don't give up when facing challenges
3. **Customer Focus**: Understand your customers' needs
4. **Adaptability**: Be ready to pivot when necessary

## Getting Started

Starting your entrepreneurial journey requires careful planning and execution. Here are some steps to help you begin:

- Identify a problem worth solving
- Research your market thoroughly
- Build a minimum viable product (MVP)
- Gather feedback and iterate
- Scale your business sustainably

Remember, every successful entrepreneur started with a single step. Take yours today!`,
        author: "E-Cell Team",
        image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80",
        tags: ["entrepreneurship", "startup", "business"]
    },
    {
        title: "Top 10 Startup Ideas for 2025",
        content: `# Innovative Startup Ideas for the Future

The business landscape is constantly evolving, and 2025 presents exciting opportunities for aspiring entrepreneurs. Here are ten promising startup ideas:

## 1. AI-Powered Education Platforms
Personalized learning experiences using artificial intelligence.

## 2. Sustainable Fashion Marketplace
Connect eco-conscious consumers with sustainable fashion brands.

## 3. Mental Health Tech
Apps and platforms focusing on mental wellness and accessibility.

## 4. Remote Work Solutions
Tools to enhance productivity and collaboration for distributed teams.

## 5. Local Food Networks
Platforms connecting local farmers directly with consumers.

## 6. Green Energy Solutions
Innovative renewable energy products for homes and businesses.

## 7. Senior Care Technology
Tech solutions to improve quality of life for elderly populations.

## 8. Blockchain Applications
Beyond cryptocurrency - supply chain, healthcare, and more.

## 9. Virtual Events Platform
Next-generation virtual and hybrid event experiences.

## 10. Personalized Health Tech
Wearables and apps for customized health monitoring.

Each of these ideas addresses real market needs. The key is execution and finding your unique angle!`,
        author: "Innovation Team",
        image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80",
        tags: ["ideas", "innovation", "2025", "trends"]
    },
    {
        title: "How to Pitch Your Startup to Investors",
        content: `# Mastering the Art of the Pitch

Pitching to investors is a critical skill for any entrepreneur. Here's how to make your pitch stand out:

## The Perfect Pitch Structure

### 1. The Hook (30 seconds)
Start with a compelling story or statistic that grabs attention.

### 2. The Problem (1 minute)
Clearly articulate the problem you're solving. Make it relatable and urgent.

### 3. Your Solution (2 minutes)
Explain how your product or service solves this problem better than anyone else.

### 4. Market Opportunity (1 minute)
Show the size of the market and your growth potential.

### 5. Business Model (1 minute)
Explain how you make money.

### 6. Traction (1 minute)
Share your achievements, metrics, and milestones.

### 7. The Team (1 minute)
Highlight your team's expertise and why you're uniquely positioned to succeed.

### 8. The Ask (30 seconds)
Clearly state how much funding you need and what you'll use it for.

## Pro Tips

- Practice until it's second nature
- Use storytelling to create emotional connection
- Have clear, compelling visuals
- Be ready for tough questions
- Show passion and confidence

Remember: investors invest in people as much as ideas. Show them why you're the right person to bring this vision to life!`,
        author: "Funding Advisory",
        image: "https://images.unsplash.com/photo-1560472355-536de3962603?w=800&q=80",
        tags: ["funding", "investors", "pitch", "advice"]
    }
];

const sampleEvents = [
    {
        title: "Startup Weekend 2025",
        description: `Join us for an intensive 54-hour event where aspiring entrepreneurs can experience startup life!

**What to Expect:**
- Form teams around ideas
- Validate your business model
- Build a prototype
- Pitch to judges and investors

**Who Should Attend:**
- Developers
- Designers
- Business professionals
- Anyone with a startup idea

**Prizes:**
- 1st Place: $5,000 + Incubator spot
- 2nd Place: $2,000
- 3rd Place: $1,000

Food, mentorship, and networking opportunities included!`,
        date: new Date('2025-11-15T09:00:00'),
        location: "Innovation Hub, Tech Park",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
        registrationLink: "https://example.com/register/startup-weekend"
    },
    {
        title: "Entrepreneurship Masterclass",
        description: `Learn from successful entrepreneurs who've built and scaled businesses from scratch.

**Featured Speakers:**
- Sarah Johnson - Founder of TechVentures
- Mike Chen - Serial Entrepreneur
- Priya Sharma - VC Partner at Growth Capital

**Topics Covered:**
- Finding Product-Market Fit
- Growth Hacking Strategies
- Fundraising Fundamentals
- Building High-Performance Teams
- Scaling Your Business

**Schedule:**
- 9:00 AM - Registration & Networking
- 10:00 AM - Keynote Session
- 12:00 PM - Lunch & Networking
- 1:00 PM - Workshop Sessions
- 4:00 PM - Panel Discussion
- 5:00 PM - Networking Reception

Limited seats available. Register now!`,
        date: new Date('2025-12-05T09:00:00'),
        location: "Grand Conference Center, Downtown",
        image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80",
        registrationLink: "https://example.com/register/masterclass"
    },
    {
        title: "Pitch Competition Finals",
        description: `Watch the top 10 startups from our accelerator program pitch for the grand prize!

**Competition Details:**
- 10 finalist startups
- 5-minute pitch + 5-minute Q&A
- Live judging by industry experts
- Audience voting for People's Choice Award

**Prize Pool:**
- Grand Prize: $50,000 investment
- Runner-up: $25,000 investment
- People's Choice: $10,000

**Judges Panel:**
- Top VCs from leading firms
- Successful entrepreneurs
- Industry experts

Come support the next generation of entrepreneurs and witness the future of innovation!

**Event Highlights:**
- Networking with investors and entrepreneurs
- Startup expo showcasing innovative products
- Live entertainment and refreshments
- Exclusive startup ecosystem insights`,
        date: new Date('2025-11-25T18:00:00'),
        location: "Auditorium, Business School Campus",
        image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80",
        registrationLink: "https://example.com/register/pitch-competition"
    }
];

const sampleMedia = [
    // Photos
    {
        title: "Startup Weekend 2024 - Team Collaboration",
        type: "photo",
        url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80",
        category: "Events"
    },
    {
        title: "Guest Speaker Session",
        type: "photo",
        url: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=1200&q=80",
        category: "Workshops"
    },
    {
        title: "Networking Evening",
        type: "photo",
        url: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=1200&q=80",
        category: "Networking"
    },
    {
        title: "Innovation Lab",
        type: "photo",
        url: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80",
        category: "Facilities"
    },
    {
        title: "Pitch Competition 2024",
        type: "photo",
        url: "https://images.unsplash.com/photo-1559223607-a43c990c2977?w=1200&q=80",
        category: "Competitions"
    },
    {
        title: "Hackathon Winners",
        type: "photo",
        url: "https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=1200&q=80",
        category: "Achievements"
    },
    // Videos
    {
        title: "E-Cell Introduction 2025",
        type: "video",
        url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        category: "Introduction"
    },
    {
        title: "Startup Success Stories",
        type: "video",
        url: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
        category: "Inspiration"
    },
    {
        title: "How to Build a Startup - Workshop Highlights",
        type: "video",
        url: "https://www.youtube.com/watch?v=ZoqgAy3h4OM",
        category: "Education"
    },
    {
        title: "Campus Entrepreneurship Event Recap",
        type: "video",
        url: "https://www.youtube.com/watch?v=3JZ_D3ELwOQ",
        category: "Events"
    }
];

// Seed function
async function seedDatabase() {
    try {
        console.log('🌱 Starting database seeding...');

        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Clear existing data (optional - comment out if you want to keep existing data)
        console.log('🗑️  Clearing existing data...');
        await Blog.deleteMany({});
        await Event.deleteMany({});
        await Media.deleteMany({});
        console.log('✅ Existing data cleared');

        // Insert sample blogs
        console.log('📝 Inserting sample blogs...');
        const blogs = await Blog.insertMany(sampleBlogs);
        console.log(`✅ Inserted ${blogs.length} blogs`);

        // Insert sample events
        console.log('📅 Inserting sample events...');
        const events = await Event.insertMany(sampleEvents);
        console.log(`✅ Inserted ${events.length} events`);

        // Insert sample media
        console.log('📸 Inserting sample media...');
        const media = await Media.insertMany(sampleMedia);
        console.log(`✅ Inserted ${media.length} media items`);

        console.log('\n🎉 Database seeding completed successfully!');
        console.log('\n📊 Summary:');
        console.log(`   - Blogs: ${blogs.length}`);
        console.log(`   - Events: ${events.length}`);
        console.log(`   - Media: ${media.length} (${media.filter(m => m.type === 'photo').length} photos, ${media.filter(m => m.type === 'video').length} videos)`);

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
}

// Run the seed function
seedDatabase();
