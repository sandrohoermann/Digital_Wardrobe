import request from 'supertest';
import mongoose from 'mongoose';
import app from '../../index';
import ClothingItem from '../../model/ClothingItem';
import { MongoMemoryServer } from 'mongodb-memory-server';


// Memory server setup and delete after use
let mongoServer: MongoMemoryServer;

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);
});

afterEach(async () => {
    if (!mongoose.connection.db) {
        console.warn('Skipping cleanup: No database connection.');
        return;
    }
    const collections = await mongoose.connection.db.collections();
    for (const collection of collections) {
        await collection.deleteMany({});
    }
});

afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
});


describe('ClothingItem CRUD Integration', () => {

    it('creates a clothing item', async () => {
        const res = await request(app)
            .post('/api1/clothing-items/createClothingItem')
            .field('name', 'New')
            .field('scannerId', '1234567891019')
            .field('category', 'top')
            .field('color', 'green')
            .field('size', 'L')
            .field('inWardrobe', 'true')
            .field('numWear', '1')
            .field('fav', 'false')
            .attach('imagePath', 'src/db/init/images/beanie_001.png');

        expect(res.status).toBe(201);
        expect(res.body.item.name).toBe('New');
    });

    it('reads all clothing items', async () => {
        await ClothingItem.create({ name: 'Test', scannerId: '1234567891011', category: 'top', color: 'red', size: 'L', inWardrobe: true, numWear: 1, fav: false, imagePath: 'uploads/x.jpg' });

        const res = await request(app).get('/api1/clothing-items/getClothingItems');
        expect(res.status).toBe(200);
        expect(res.body.length).toBeGreaterThan(0);
    });

    it('updates a clothing item', async () => {
        const item = await ClothingItem.create({ name: 'Old', scannerId: '123467890123', category: 'top', color: 'green', size: 'L', inWardrobe: true, numWear: 1, fav: false, imagePath: 'uploads/y.jpg' });

        const res = await request(app)
            .patch(`/api1/clothing-items/${item._id}`)
            .send({ color: 'black' });

        expect(res.status).toBe(200);
        expect(res.body.updatedItem.color).toBe('black');
    });

    it('deletes a clothing item', async () => {
        const item = await ClothingItem.create({ name: 'DeleteMe', scannerId: '123467890124', category: 'top', color: 'black', size: 'L', inWardrobe: true, numWear: 1, fav: false, imagePath: 'uploads/z.jpg' });

        const res = await request(app).delete(`/api1/clothing-items/${item._id}`);
        expect(res.status).toBe(200);

        const deleted = await ClothingItem.findById(item._id);
        expect(deleted).toBeNull();
    });

    it('returns 400 if required fields are missing', async () => {
        const res = await request(app)
            .post('/api1/clothing-items/createClothingItem')
            .field('scannerId', '1234567891019')
            // missing: name, category, size, color, image
            .attach('imagePath', 'src/db/init/images/beanie_001.png');

        expect(res.status).toBe(400);
        expect(res.body.error).toBeDefined();
    });

    it('returns 404 if item to update does not exist', async () => {
        const nonExistentId = new mongoose.Types.ObjectId();

        const res = await request(app)
            .patch(`/api1/clothing-items/${nonExistentId}`)
            .send({ color: 'pink' });

        expect(res.status).toBe(404);
        expect(res.body.error || res.body.message).toBeDefined();
    });

    it('returns 404 if item to delete does not exist', async () => {
        const nonExistentId = new mongoose.Types.ObjectId();

        const res = await request(app).delete(`/api1/clothing-items/${nonExistentId}`);

        expect(res.status).toBe(404);
        expect(res.body.error || res.body.message).toBeDefined();
    });
});