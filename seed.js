const mongoose = require('mongoose');
require('dotenv').config();

const Project = require('./models/Project');
const Skill = require('./models/Skill');

// Sample data
const sampleProjects = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-featured online store with cart functionality, payment integration, and admin dashboard. Built with MERN stack and Stripe for payments.',
    techStack: ['React', 'Node.js', 'MongoDB', 'Express', 'Stripe', 'Tailwind CSS'],
    image: 'https://via.placeholder.com/400x200?text=E-Commerce',
    repoUrl: 'https://github.com/meet2104/ecommerce',
    liveUrl: 'https://ecommerce-demo.vercel.app',
    featured: true,
    category: 'MERN'
  },
  {
    title: 'AI Content Generator',
    description: 'An AI-powered content generation tool using OpenAI GPT-4. Creates blog posts, social media content, and marketing copy automatically.',
    techStack: ['React', 'Node.js', 'OpenAI API', 'N8N', 'MongoDB'],
    image: 'https://via.placeholder.com/400x200?text=AI+Content',
    repoUrl: 'https://github.com/meet2104/ai-content',
    liveUrl: 'https://ai-content-generator.vercel.app',
    featured: true,
    category: 'AI/Automation'
  },
  {
    title: 'Task Management App',
    description: 'Collaborative task management application with real-time updates, team collaboration features, and progress tracking.',
    techStack: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Express'],
    image: 'https://via.placeholder.com/400x200?text=Task+Manager',
    repoUrl: 'https://github.com/meet2104/task-manager',
    liveUrl: 'https://task-manager.vercel.app',
    featured: false,
    category: 'Full-Stack'
  },
  {
    title: 'Weather Dashboard',
    description: 'Real-time weather dashboard with location-based forecasts, interactive maps, and severe weather alerts.',
    techStack: ['React', 'OpenWeather API', 'Chart.js', 'Tailwind CSS'],
    image: 'https://via.placeholder.com/400x200?text=Weather',
    repoUrl: 'https://github.com/meet2104/weather-app',
    liveUrl: 'https://weather-dashboard.vercel.app',
    featured: false,
    category: 'MERN'
  }
];

const sampleSkills = [
  {
    category: 'Frontend',
    skills: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'Next.js'],
    proficiency: 'Advanced'
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'REST API', 'GraphQL'],
    proficiency: 'Advanced'
  },
  {
    category: 'AI/Automation',
    skills: ['N8N', 'OpenAI', 'LangChain', 'AI Agents', 'Workflow Automation', 'Zapier'],
    proficiency: 'Intermediate'
  },
  {
    category: 'Database',
    skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis'],
    proficiency: 'Advanced'
  },
  {
    category: 'DevOps',
    skills: ['Docker', 'Git', 'GitHub Actions', 'Vercel', 'Railway', 'AWS Basics'],
    proficiency: 'Intermediate'
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data (optional - comment out if you want to keep existing data)
    await Project.deleteMany({});
    await Skill.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Insert sample projects
    const insertedProjects = await Project.insertMany(sampleProjects);
    console.log(`✅ Inserted ${insertedProjects.length} projects`);

    // Insert sample skills
    const insertedSkills = await Skill.insertMany(sampleSkills);
    console.log(`✅ Inserted ${insertedSkills.length} skill categories`);

    console.log('\n🎉 Database seeded successfully!');
    console.log('\nSample Data:');
    console.log('- Projects:', insertedProjects.map(p => p.title));
    console.log('- Skill Categories:', insertedSkills.map(s => s.category));

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
}

seedDatabase();
