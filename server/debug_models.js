try {
    console.log('Loading User...');
    const User = require('./models/User');
    console.log('User:', User ? 'Loaded' : 'FAIL');

    console.log('Loading Catch...');
    const Catch = require('./models/Catch');
    console.log('Catch:', Catch ? 'Loaded' : 'FAIL');

    console.log('Loading ScenicSpot...');
    const ScenicSpot = require('./models/ScenicSpot');
    console.log('ScenicSpot:', ScenicSpot ? 'Loaded' : 'FAIL');

    console.log('Loading DangerousSpot...');
    const DangerousSpot = require('./models/DangerousSpot');
    console.log('DangerousSpot:', DangerousSpot ? 'Loaded' : 'FAIL');

    console.log('All models loaded successfully.');
} catch (error) {
    console.error('Error loading models:', error);
}
