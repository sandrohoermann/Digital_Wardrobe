import request from 'supertest';
import mongoose from 'mongoose';
import app from '../../index';
import ClothingItem from '../../model/ClothingItem';


const mongoUrl = process.env.MONGO_URL || 'mongodb://blabla:password@localhost:27017/myWardrobe?authSource=admin';

beforeAll(async () => {
    await mongoose.connect(mongoUrl);
});

afterAll(async () => {
    await mongoose.connection.close();
});

afterEach(async () => {
    await ClothingItem.deleteMany({});
});

describe('ClothingItem CRUD Integration', () => {

    it('creates a clothing item', async () => {
        const res = await request(app)
            .post('/api1/clothing-items/createClothingItem')
            .field('name', 'New')
            .field('scannerId', 'abc0000')
            .field('category', 'top')
            .field('color', 'green')
            .field('size', 'L')
            .field('inWardrobe', 'true')
            .field('numWear', '1')
            .field('fav', 'false')
            .field('imagePath', 'uploads/v.jpg');

        expect(res.status).toBe(201);
        expect(res.body.item.name).toBe('New');
    });

    it('reads all clothing items', async () => {
        await ClothingItem.create({ name: 'Test', scannerId: 'abc123', category: 'top', color: 'red', size: 'L', inWardrobe: true, numWear: 1, fav: false, imagePath: 'uploads/x.jpg' });

        const res = await request(app).get('/api1/clothing-items/getClothingItems');
        expect(res.status).toBe(200);
        expect(res.body.length).toBeGreaterThan(0);
    });

    it('updates a clothing item', async () => {
        const item = await ClothingItem.create({ name: 'Old', scannerId: 'abc456', category: 'top', color: 'green', size: 'L', inWardrobe: true, numWear: 1, fav: false, imagePath: 'uploads/y.jpg' });

        const res = await request(app)
            .patch(`/api1/clothing-items/${item._id}`)
            .send({ color: 'black' });

        expect(res.status).toBe(200);
        expect(res.body.updatedItem.color).toBe('black');
    });

    it('deletes a clothing item', async () => {
        const item = await ClothingItem.create({ name: 'DeleteMe', scannerId: 'abc789', category: 'top', color: 'black', size: 'L', inWardrobe: true, numWear: 1, fav: false, imagePath: 'uploads/z.jpg' });

        const res = await request(app).delete(`/api1/clothing-items/${item._id}`);
        expect(res.status).toBe(200);

        const deleted = await ClothingItem.findById(item._id);
        expect(deleted).toBeNull();
    });
});