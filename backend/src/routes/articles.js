const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const Article = require('../models/Article');
const { authenticate, isAdmin } = require('../middleware/auth');
const llmService = require('../services/llmService');

// Rate limiter for LLM endpoint
const llmLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // 10 requests per window
  message: 'Too many summarization requests, please try again later'
});

// Create article
router.post('/', authenticate, async (req, res) => {
  try {
    const { title, content, tags } = req.body;

    const article = new Article({
      title,
      content,
      tags: tags || [],
      createdBy: req.user._id
    });

    await article.save();
    await article.populate('createdBy', 'name email');

    res.status(201).json({
      message: 'Article created successfully',
      article
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all articles with pagination and search
router.get('/', authenticate, async (req, res) => {
  try {
    const { page = 1, limit = 10, search, tags } = req.query;
    const query = {};

    // Search functionality
    if (search) {
      query.$text = { $search: search };
    }

    // Filter by tags
    if (tags) {
      query.tags = { $in: tags.split(',') };
    }

    const articles = await Article.find(query)
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await Article.countDocuments(query);

    res.json({
      articles,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single article
router.get('/:id', authenticate, async (req, res) => {
  try {
    const article = await Article.findById(req.params.id)
      .populate('createdBy', 'name email');

    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }

    res.json({ article });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update article
router.put('/:id', authenticate, async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }

    // Check if user is owner or admin
    if (article.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' });
    }

    const { title, content, tags } = req.body;

    if (title) article.title = title;
    if (content) article.content = content;
    if (tags) article.tags = tags;

    await article.save();
    await article.populate('createdBy', 'name email');

    res.json({
      message: 'Article updated successfully',
      article
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete article (admin only)
router.delete('/:id', authenticate, isAdmin, async (req, res) => {
  try {
    const article = await Article.findByIdAndDelete(req.params.id);

    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }

    res.json({ message: 'Article deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Summarize article with LLM
router.post('/:id/summarize', authenticate, llmLimiter, async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }

    // Generate summary using LLM
    const summary = await llmService.summarize(article.content);
    
    // Save summary to article
    article.summary = summary;
    await article.save();
    await article.populate('createdBy', 'name email');

    res.json({
      message: 'Summary generated successfully',
      article
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
