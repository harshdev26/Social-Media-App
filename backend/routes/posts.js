const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const { createPost, getPosts, likePost, commentPost } = require('../controllers/postsController');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

router.get('/', getPosts);
router.post('/', auth, upload.single('image'), createPost);
router.post('/:postId/like', auth, likePost);
router.post('/:postId/comment', auth, commentPost);

module.exports = router;
