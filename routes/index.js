
const express = require('express');
const crypto = require('crypto');
const router = express.Router();

const MAX_COMMENT_LENGTH = 500;
const MAX_NAME_LENGTH = 80;
const PAGE_SIZE = 10;

// Prevent accidental duplicate submissions.
// This is an in-memory prototype safeguard.
const submittedTokens = new Map();

function cleanOldTokens() {
  const now = Date.now();

  for (const [token, timestamp] of submittedTokens) {
    if (now - timestamp > 10 * 60 * 1000) {
      submittedTokens.delete(token);
    }
  }
}

// Shared function for displaying customer comments
function renderComments(req, res, page, errorMessage = null, status = 200) {
  req.db.query(
    'SELECT COUNT(*) AS total FROM comments',
    (err, countResults) => {
      if (err) {
        console.error('Comment count error:', err);

        return res.status(503).render('comments', {
          title: 'Community',
          comments: [],
          page: 1,
          totalPages: 1,
          error: 'Our community board is temporarily unavailable.',
          submissionToken: crypto.randomUUID()
        });
      }

      const total = countResults[0].total;
      const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
      const currentPage = Math.min(page, totalPages);
      const offset = (currentPage - 1) * PAGE_SIZE;

      req.db.query(
        `SELECT id, name, comment, created_at
         FROM comments
         ORDER BY created_at DESC, id DESC
         LIMIT ? OFFSET ?`,
        [PAGE_SIZE, offset],
        (err, results) => {
          if (err) {
            console.error('Comment retrieval error:', err);

            return res.status(503).render('comments', {
              title: 'Community',
              comments: [],
              page: currentPage,
              totalPages,
              error: 'We could not load comments. Please try again later.',
              submissionToken: crypto.randomUUID()
            });
          }

          res.status(status).render('comments', {
            title: 'Community',
            comments: results,
            page: currentPage,
            totalPages,
            error: errorMessage,
            submissionToken: crypto.randomUUID()
          });
        }
      );
    }
  );
}

// Homepage
router.get('/', function (req, res) {
  res.render('index', {
    title: 'Home'
  });
});

// Menu page
router.get('/menu', function (req, res) {
  res.render('menu', {
    title: 'Our Menu'
  });
});

// Our Story page
router.get(['/about', '/our-story'], function (req, res) {
  res.render('about', {
    title: 'Our Story'
  });
});

// Community page
router.get(['/comments', '/community'], function (req, res) {
  const requestedPage = parseInt(req.query.page, 10) || 1;
  const page = Math.max(1, requestedPage);

  renderComments(req, res, page);
});

// Submit a customer comment
router.post('/comments/create', function (req, res) {
  const name = typeof req.body.name === 'string'
    ? req.body.name.trim()
    : '';

  const comment = typeof req.body.comment === 'string'
    ? req.body.comment.trim()
    : '';

  const token = typeof req.body.submissionToken === 'string'
    ? req.body.submissionToken
    : '';

  // Validate required fields
  if (!name || !comment) {
    return renderComments(
      req,
      res,
      1,
      'Please enter both your name and your comment.',
      400
    );
  }

  // Validate maximum lengths
  if (name.length > MAX_NAME_LENGTH) {
    return renderComments(
      req,
      res,
      1,
      'Your name must be 80 characters or fewer.',
      400
    );
  }

  if (comment.length > MAX_COMMENT_LENGTH) {
    return renderComments(
      req,
      res,
      1,
      'Your comment must be 500 characters or fewer.',
      400
    );
  }

  if (!token || token.length > 100) {
    return renderComments(
      req,
      res,
      1,
      'Please refresh the page and try again.',
      400
    );
  }

  // Clean expired tokens and reject duplicate submissions
  cleanOldTokens();

  if (submittedTokens.has(token)) {
    return renderComments(
      req,
      res,
      1,
      'This comment has already been submitted. Thank you!',
      409
    );
  }

  // Reserve the token before database insertion
  submittedTokens.set(token, Date.now());

  // MySQL generates the timestamp
  req.db.query(
    `INSERT INTO comments (name, comment, created_at)
     VALUES (?, ?, CURRENT_TIMESTAMP)`,
    [name, comment],
    (err) => {
      if (err) {
        submittedTokens.delete(token);
        console.error('Comment insertion error:', err);

        return renderComments(
          req,
          res,
          1,
          'We could not save your comment. Please try again later.',
          503
        );
      }

      res.redirect(303, '/comments');
    }
  );
});

module.exports = router;