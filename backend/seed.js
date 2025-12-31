import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Todo from './models/Todo.js';

dotenv.config();

const sampleTodos = [
    {
        title: 'Complete MERN Project Documentation',
        description: 'Write comprehensive README and setup guides for the todo application',
        priority: 'high',
        completed: false,
        dueDate: new Date('2024-01-15')
    },
    {
        title: 'Review Pull Requests',
        description: 'Check and approve pending PRs from team members',
        priority: 'medium',
        completed: false,
        dueDate: new Date('2024-01-10')
    },
    {
        title: 'Update Dependencies',
        description: 'Update all npm packages to latest stable versions',
        priority: 'low',
        completed: true,
        dueDate: new Date('2024-01-05')
    },
    {
        title: 'Design New Landing Page',
        description: 'Create mockups for the new homepage redesign',
        priority: 'high',
        completed: false,
        dueDate: new Date('2024-01-20')
    },
    {
        title: 'Fix Authentication Bug',
        description: 'Resolve JWT token refresh issue in production',
        priority: 'high',
        completed: true,
        dueDate: new Date('2024-01-08')
    },
    {
        title: 'Weekly Team Meeting',
        description: 'Discuss sprint progress and upcoming features',
        priority: 'medium',
        completed: true,
        dueDate: new Date('2024-01-07')
    },
    {
        title: 'Optimize Database Queries',
        description: 'Add indexes and improve query performance',
        priority: 'medium',
        completed: false,
        dueDate: new Date('2024-01-12')
    },
    {
        title: 'Write Unit Tests',
        description: 'Increase test coverage to 80% for critical modules',
        priority: 'medium',
        completed: false,
        dueDate: new Date('2024-01-18')
    },
    {
        title: 'Setup CI/CD Pipeline',
        description: 'Configure GitHub Actions for automated deployments',
        priority: 'low',
        completed: false,
        dueDate: new Date('2024-01-25')
    },
    {
        title: 'Client Presentation',
        description: 'Prepare demo slides for stakeholder meeting',
        priority: 'high',
        completed: false,
        dueDate: new Date('2024-01-14')
    },
    {
        title: 'Code Review Session',
        description: 'Review backend authentication module with senior dev',
        priority: 'medium',
        completed: true,
        dueDate: new Date('2024-01-06')
    },
    {
        title: 'Refactor API Endpoints',
        description: 'Improve REST API structure and naming conventions',
        priority: 'low',
        completed: false,
        dueDate: new Date('2024-01-22')
    }
];

const seedDatabase = async () => {
    try {
        console.log('🌱 Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        console.log('🗑️  Clearing existing todos...');
        await Todo.deleteMany({});
        console.log('✅ Cleared existing data');

        console.log('📝 Inserting sample todos...');
        await Todo.insertMany(sampleTodos);
        console.log(`✅ Inserted ${sampleTodos.length} sample todos`);

        console.log('🎉 Database seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
