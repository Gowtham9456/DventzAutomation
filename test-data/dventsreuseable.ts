export const data = [
    {
        username: 'admin@ems.com',
        password: 'Demo@1234',
        OTP: '123456',
        expected: 'success'
    },
    {
        username: 'admin@ems.com',
        password: 'wrong123',
        expected: 'failure'
    },
    {
        username: 'admin.com',
        password: 'Demo@1234',
        expected: 'failure'
    }
];