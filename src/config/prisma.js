// config/prisma.js
const { PrismaClient } = require('../../generated/client'); // <-- đường dẫn tới thư mục generate
const prisma = new PrismaClient();
module.exports = prisma;
