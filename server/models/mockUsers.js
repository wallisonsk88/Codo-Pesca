// Simulating a database in memory/file for development speed
const users = [
    {
        id: 1,
        name: 'Admin',
        email: 'admin@gravit.com',
        // Password: admin123
        password: '$2b$12$GiAe/VQum.cn2FROWUhCienZvOOdwojfOm20S16ullHxnb6lutjZ2',
        role: 'admin'
    }
];

module.exports = users;
