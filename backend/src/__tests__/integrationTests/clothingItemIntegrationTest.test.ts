import request from 'supertest';
import mongoose from 'mongoose';
import app from '../../app';
import ClothingItem from '../../model/ClothingItem';

beforeAll(async () => {
    await mongoose.connect('mongodb://localhost:27017/clothing-test');
});

afterAll(async () => {
    await mongoose.connection.close();
});

afterEach(async () => {
    await ClothingItem.deleteMany({});
});

describe('ClothingItem CRUD Integration', () => {

    it('should create a clothing item', async () => {
        const itemData = {
            name: 'T-Shirt',
            category: 'tops',
            color: 'blue',
            size: 'M',
            inWardrobe: true,
            numWear: 0,
            fav: false,
            imagePath: 'uploads/test-image.jpg'
        };

        const res = await request(app)
            .post('/api/clothing')
            .send(itemData);

        expect(res.status).toBe(201);
        expect(res.body.item).toHaveProperty('_id');
        expect(res.body.item.name).toBe(itemData.name);
    });

    it('should get all clothing items', async () => {
        await ClothingItem.create({
            name: 'Test Shirt',
            category: 'tops',
            color: 'red',
            size: 'L',
            inWardrobe: true,
            numWear: 1,
            fav: false,
            imagePath: 'uploads/test.jpg'
        });

        const res = await request(app).get('/api/clothing');

        expect(res.status).toBe(200);
        expect(res.body.length).toBeGreaterThan(0);
    });

    it('should update a clothing item', async () => {
        const item = await ClothingItem.create({
            name: 'Pants',
            category: 'bottoms',
            color: 'black',
            size: 'M',
            inWardrobe: true,
            numWear: 2,
            fav: false,
            imagePath: 'uploads/pants.jpg'
        });

        const res = await request(app)
            .patch(`/api/clothing/${item._id}`)
            .send({ color: 'gray' });

        expect(res.status).toBe(200);
        expect(res.body.updatedItem.color).toBe('gray');
    });

    it('should delete a clothing item', async () => {
        const item = await ClothingItem.create({
            name: 'Jacket',
            category: 'outerwear',
            color: 'green',
            size: 'L',
            inWardrobe: true,
            numWear: 3,
            fav: false,
            imagePath: 'uploads/jacket.jpg'
        });

        const res = await request(app).delete(`/api/clothing/${item._id}`);
        expect(res.status).toBe(200);

        const found = await ClothingItem.findById(item._id);
        expect(found).toBeNull();
    });
});
