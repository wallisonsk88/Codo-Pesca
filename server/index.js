const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

const authRoutes = require('./routes/auth');
const catchRoutes = require('./routes/catches');
const speciesRoutes = require('./routes/species');
const baitRoutes = require('./routes/baits');
const scenicSpotRoutes = require('./routes/scenicSpots');
const dangerousSpotRoutes = require('./routes/dangerousSpots');
const rankingRoutes = require('./routes/rankings');

app.use('/api/auth', authRoutes);
app.use('/api/catches', catchRoutes);
app.use('/api/species', speciesRoutes);
app.use('/api/baits', baitRoutes);
app.use('/api/scenic-spots', scenicSpotRoutes);
app.use('/api/dangerous-spots', dangerousSpotRoutes);
app.use('/api/rankings', rankingRoutes);

app.get('/', (req, res) => {
    res.send('API App Pesca is running');
});

const sequelize = require('./config/database');
const User = require('./models/User');
const Species = require('./models/Species');
const Bait = require('./models/Bait');
const Catch = require('./models/Catch');
const ScenicSpot = require('./models/ScenicSpot');
const DangerousSpot = require('./models/DangerousSpot');

// Define Associations
User.hasMany(Catch, { foreignKey: 'userId' });
Catch.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(ScenicSpot, { foreignKey: 'userId' });
ScenicSpot.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(DangerousSpot, { foreignKey: 'userId' });
DangerousSpot.belongsTo(User, { foreignKey: 'userId' });

// Import seed data
const mockSpecies = require('./models/mockSpecies');
const mockBaits = require('./models/mockBaits');
// We can seed a default user too
const bcrypt = require('bcryptjs');

app.listen(PORT, async () => {
    console.log(`Server running on port ${PORT}`);
    try {
        await sequelize.sync({ alter: true }); // Alter table to match model changes
        console.log('Database synced successfully');

        // SEED DATA IF EMPTY
        const speciesCount = await Species.count();
        if (speciesCount === 0) {
            console.log('Seeding Species...');
            await Species.bulkCreate(mockSpecies);
        }

        const baitsCount = await Bait.count();
        if (baitsCount === 0) {
            console.log('Seeding Baits...');
            await Bait.bulkCreate(mockBaits);
        }

        const userCount = await User.count();
        if (userCount === 0) {
            console.log('Seeding Default User...');
            const hashedPassword = await bcrypt.hash('123456', 12);
            await User.create({
                username: 'Wallison',
                email: 'admin@codopesca.com', // Added email for admin
                password: hashedPassword,
                role: 'admin'
            });
        }

    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
});
