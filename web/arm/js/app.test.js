const { calculateRegression } = require('./app.js');

describe('calculateRegression', () => {
    test('should calculate correct slope and intercept for linear data', () => {
        const times = [0, 1, 2];
        const values = [0, 2, 4];
        const result = calculateRegression(times, values);
        expect(result.m).toBe(2);
        expect(result.b).toBe(0);
    });

    test('should handle flat data', () => {
        const times = [0, 1, 2];
        const values = [5, 5, 5];
        const result = calculateRegression(times, values);
        expect(result.m).toBe(0);
        expect(result.b).toBe(5);
    });
});
