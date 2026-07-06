import express from 'express';
// Using built-in fetch, no external package needed
import LearningPath from '../models/LearningPath.js';
import Course from '../models/Course.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Helper: find a course or learning path by ID
const findCourseOrPath = async (courseId) => {
  let doc = await LearningPath.findById(courseId);
  if (!doc) doc = await Course.findById(courseId);
  return doc;
};

// Simple mock lesson generator used when no Anthropic key is present
const generateMockLesson = (moduleTitle, courseCategory) => {
  return {
    pageTitle: `${moduleTitle} Tutorial`,
    introduction: `Learn the basics of ${moduleTitle} in ${courseCategory}.`,
    sections: [
      {
        heading: `What is ${moduleTitle}`,
        text: `An overview of ${moduleTitle}.`,
        hasExample: false,
        exampleCode: '',
        exampleOutput: '',
        afterText: ''
      },
      {
        heading: `How ${moduleTitle} works`,
        text: `Explanation of how ${moduleTitle} works.`,
        hasExample: false,
        exampleCode: '',
        exampleOutput: '',
        afterText: ''
      },
      {
        heading: `Common uses of ${moduleTitle}`,
        text: `Typical scenarios where ${moduleTitle} is applied.`,
        hasExample: false,
        exampleCode: '',
        exampleOutput: '',
        afterText: ''
      },
      {
        heading: `Example code`,
        text: `A simple example for ${moduleTitle}.`,
        hasExample: true,
        exampleCode: `// ${moduleTitle} example in ${courseCategory}\nconsole.log('Hello ${moduleTitle}');`,
        exampleOutput: 'Hello ${moduleTitle}',
        afterText: `The above code prints a greeting using ${moduleTitle}.`
      },
      {
        heading: `Best practices`,
        text: `Tips and best practices for ${moduleTitle}.`,
        hasExample: false,
        exampleCode: '',
        exampleOutput: '',
        afterText: ''
      }
    ],
    tryItCode: {
      code: `// Try ${moduleTitle} here\n// Write your code below\n`,
      description: `Practice ${moduleTitle} in a sandbox.`
    },
    exercises: [
      {
        question: `Fill in the missing part for ${moduleTitle}`,
        incompleteCode: `// Complete the code for ${moduleTitle}\nfunction demo() { ___ }`,
        answer: `function demo() { console.log('demo'); }`
      },
      {
        question: `Second exercise for ${moduleTitle}`,
        incompleteCode: `// Write a ${moduleTitle} function\nconst fn = () => { ___ }`,
        answer: `const fn = () => { return true; }`
      }
    ],
    summary: [
      `Key point 1 about ${moduleTitle}`,
      `Key point 2 about ${moduleTitle}`,
      `Key point 3 about ${moduleTitle}`,
      `Key point 4 about ${moduleTitle}`,
      `Key point 5 about ${moduleTitle}`
    ]
  };
};

/**
 * POST /api/lessons/generate
 * Generates a full study chapter for a given module.
 */
router.post('/generate', protect, async (req, res) => {
  const { moduleTitle, courseCategory, moduleId, courseId } = req.body;

  if (!moduleTitle || !courseCategory || !moduleId || !courseId) {
    return res.status(400).json({ message: 'moduleTitle, courseCategory, moduleId, courseId are required.' });
  }

  try {
    const doc = await findCourseOrPath(courseId);
    if (!doc) return res.status(404).json({ message: 'Course not found.' });

    const courseTitle = doc.title ?? doc.name ?? '';
    const prompt = `You are an expert instructor creating a self-study tutorial page exactly like W3Schools.

  Course: "${courseTitle}"
  Module: "${moduleTitle}"  
  Category: "${courseCategory}"

  Generate a complete tutorial for "${moduleTitle}" that teaches the student everything they need to know, step by step, with examples, exactly like W3Schools.

  Return ONLY valid JSON no markdown no backticks:\n  {
    "pageTitle": "Tutorial title for ${moduleTitle}",
    "introduction": "2-3 simple beginner-friendly sentences about what ${moduleTitle} is and why it matters",
    "sections": [
      {
        "heading": "Section heading (e.g. What is X, How X Works, Types of X, When to use X)",
        "text": "2-3 clear short paragraphs teaching this section. Simple words. Real examples.",
        "hasExample": true,
        "exampleCode": "Real working code for ${courseCategory} showing this concept. 5-15 lines with comments.",
        "exampleOutput": "What the output or result looks like when this code runs",
        "afterText": "1-2 sentences explaining what the example demonstrated"
      }
    ],
    "tryItCode": "Complete starter code for the main practice editor. Real and runnable for ${courseCategory}.",
    "exercises": [
      {
        "question": "Exercise question about ${moduleTitle}",
        "incompleteCode": "Code with ___ blanks to fill in",
        "answer": "Complete correct solution"
      },
      {
        "question": "Second exercise question",
        "incompleteCode": "Code with blanks",
        "answer": "Correct solution"
      }
    ],
    "summary": [
      "Key point 1 about ${moduleTitle}",
      "Key point 2 about ${moduleTitle}",
      "Key point 3 about ${moduleTitle}",
      "Key point 4 about ${moduleTitle}",
      "Key point 5 about ${moduleTitle}"
    ]
  }`;


    const apiKey = process.env.ANTHROPIC_API_KEY;
    const hasValidKey = apiKey && apiKey !== 'your_anthropic_api_key_here';
    let chapter = null;

    if (hasValidKey) {
      const apiResponse = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 3000,
          messages: [{ role: 'user', content: prompt }]
        })
      });

      if (!apiResponse.ok) {
        const errData = await apiResponse.json();
        return res.status(apiResponse.status).json({ message: errData.error?.message || 'Claude API error' });
      }

      const result = await apiResponse.json();
      const rawText = result.content?.[0]?.text || '';
      try {
        chapter = JSON.parse(rawText);
      } catch (e) {
        const jsonMatch = rawText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          chapter = JSON.parse(jsonMatch[0]);
        } else {
          return res.status(500).json({ message: 'Failed to parse AI response as JSON.' });
        }
      }
    } else {
      // Fallback mock lesson when API key is missing
      chapter = generateMockLesson(moduleTitle, courseCategory);
    }

    // Optional: cache lesson in the module document if schema allows it
    try {
      if (doc.modules && typeof doc.modules.id === 'function') {
        const targetModule = doc.modules.id(moduleId);
        if (targetModule && typeof targetModule.set === 'function') {
          targetModule.set('lessonContent', JSON.stringify(chapter));
          targetModule.set('lessonGeneratedAt', new Date());
          await doc.save();
        }
      }
    } catch (_) {
      // ignore caching errors silently
    }

    return res.json({ lesson: chapter, cached: false });
  } catch (error) {
    console.error('Lesson generation error:', error);
    return res.status(500).json({ message: 'Server error generating lesson.', error: error.message });
  }
});
router.post('/tutor', async (req, res) => {
  try {
    const { moduleTitle, courseCategory, message, history } = req.body;
    if (!moduleTitle || !courseCategory || !message) {
      return res.status(400).json({ message: 'moduleTitle, courseCategory, and message required.' });
    }
    const responseText = `You asked about "${message}" regarding ${moduleTitle} in ${courseCategory}. This is a placeholder response.`;
    return res.json({ content: responseText });
  } catch (err) {
    console.error('Tutor endpoint error:', err);
    return res.status(500).json({ message: 'Internal server error.' });
  }
});

export default router;
