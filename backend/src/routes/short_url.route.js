import express from 'express';
import {  createShortUrl } from '../controller/shorturl.controller.js';
// import { createShortUrlAuth } from '../services/shorturl.service.js';
// import { attachUser } from '../utile/attachUser.js';
const router = express.Router();

router.post('/', createShortUrl); 
// router.post('/', createCustomShortUrl); 
// router.post('/', createShortUrlAuth); 
 


export default router;