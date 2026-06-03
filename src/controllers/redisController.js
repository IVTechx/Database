const redisService = require('../services/redisService');

exports.create = async (req, res, next) => {
  try {
    const { title, content, author } = req.body;
    if (!title || !content || !author) {
      return res.status(400).json({ error: 'title, content, author are required' });
    }
    const post = await redisService.createPost({ title, content, author });
    res.status(201).json(post);
  } catch (err) {
    next(err);
  }
};

exports.seed = async (req, res, next) => {
  try {
    const posts = await redisService.createSamplePosts();
    res.status(201).json({ message: 'Sample Redis posts created', data: posts });
  } catch (err) {
    next(err);
  }
};

exports.list = async (req, res, next) => {
  try {
    const posts = await redisService.getAllPosts();
    res.json(posts);
  } catch (err) {
    next(err);
  }
};

exports.getOne = async (req, res, next) => {
  try {
    const post = await redisService.getPostById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const { title, content, author } = req.body;
    const updates = {};
    if (title !== undefined) updates.title = title;
    if (content !== undefined) updates.content = content;
    if (author !== undefined) updates.author = author;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    const updatedPost = await redisService.updatePost(req.params.id, updates);
    if (!updatedPost) return res.status(404).json({ error: 'Post not found' });
    res.json(updatedPost);
  } catch (err) {
    next(err);
  }
};

exports.delete = async (req, res, next) => {
  try {
    const deleted = await redisService.deletePost(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Post not found' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};
