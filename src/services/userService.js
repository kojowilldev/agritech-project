const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');


const adapter = new PrismaPg({connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

//Register a new farmer or buyer
async function createUser(fullName, phoneNumber, role) {
    return await prisma.farmer.create({
        data: {
            fullName,
            phoneNumber,
           // role: role|| 'FARMER',
        },
    });
}


// Find User by phone number (essential for USSD)
async function getUserByPhone(phoneNumber) {
    return await prisma.farmer.findUnique({
        where: {phoneNumber},
    });
}

module.exports = {
    createUser,
    getUserByPhone,
};