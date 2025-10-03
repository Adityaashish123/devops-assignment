const request = require('supertest');
const app = require('../app');

describe('REST API Endpoints', () => {
    
    describe('GET /health', () => {
        it('should return status ok', async () => {
            const response = await request(app)
                .get('/health')
                .expect(200);
            
            expect(response.body).toEqual({ status: 'ok' });
        });
    });

    describe('POST /echo', () => {
        it('should return the same JSON payload that was sent', async () => {
            const testData = {
                message: 'Hello World',
                number: 42,
                nested: {
                    key: 'value'
                }
            };

            const response = await request(app)
                .post('/echo')
                .send(testData)
                .expect(200);
            
            expect(response.body).toEqual(testData);
        });

        it('should handle empty JSON payload', async () => {
            const testData = {};

            const response = await request(app)
                .post('/echo')
                .send(testData)
                .expect(200);
            
            expect(response.body).toEqual(testData);
        });
    });
});
