
const express = require('express');
const router = express.Router();
const ChatbotController = require('../controller/ChatbotController'); 

module.exports = ({ prisma }) => {

    const chatbotController = ChatbotController({ prisma });

    router.post('/chat', chatbotController.chat);

    return router;
};