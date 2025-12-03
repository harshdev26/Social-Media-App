const Post = require('../models/Post');
const User = require('../models/User');
const fs = require('fs');
const path = require('path');

exports.createPost = async (req, res) => {
  try {
    const text = req.body.text || '';
    const image = req.file ? `/uploads/${req.file.filename}` : undefined;

    const post = new Post({ author: req.user.id, text, image });
    await post.save();
    await post.populate('author', 'username avatar');

    res.json(post);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate('author', 'username avatar').sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.likePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);
    if (!post) return res.status(404).json({ msg: 'Post not found' });

    const idx = post.likes.indexOf(req.user.id);
    if (idx === -1) post.likes.push(req.user.id);
    else post.likes.splice(idx, 1);

    await post.save();
    res.json(post);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.commentPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);
    if (!post) return res.status(404).json({ msg: 'Post not found' });

    post.comments.push({ author: req.user.id, text: req.body.text });
    await post.save();
    await post.populate('comments.author', 'username');

    res.json(post);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};
