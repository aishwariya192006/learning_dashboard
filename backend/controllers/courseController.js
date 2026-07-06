import Course from '../models/Course.js';
import LearningPath from '../models/LearningPath.js';

// @desc    Fetch all courses
// @route   GET /api/courses
const getCourses = async (req, res) => {
  const courses = await Course.find({});
  const paths = await LearningPath.find({});
  
  // Combine both, avoiding duplicates by title if necessary
  const combined = [...courses, ...paths];
  res.json(combined);
};

// @desc    Fetch single course
// @route   GET /api/courses/:id
const getCourseById = async (req, res) => {
  let course = await Course.findById(req.params.id);

  if (!course) {
    // Check if it exists as a LearningPath
    course = await LearningPath.findById(req.params.id);
  }

  if (course) {
    res.json(course);
  } else {
    res.status(404).json({ message: 'Content not found' });
  }
};

// @desc    Create a course
// @route   POST /api/courses
// @access  Private/Admin
const createCourse = async (req, res) => {
  const { title, description, level, skill, duration, modules } = req.body;

  const course = new Course({
    title,
    description,
    level,
    skill,
    duration,
    modules: modules || []
  });

  const createdCourse = await course.save();
  res.status(201).json(createdCourse);
};

// @desc    Update a course
// @route   PUT /api/courses/:id
// @access  Private/Admin
const updateCourse = async (req, res) => {
  const { title, description, level, skill, duration, modules } = req.body;

  const course = await Course.findById(req.params.id);

  if (course) {
    course.title = title || course.title;
    course.description = description || course.description;
    course.level = level || course.level;
    course.skill = skill || course.skill;
    course.duration = duration || course.duration;
    if (modules) {
      course.modules = modules;
    }

    const updatedCourse = await course.save();
    res.json(updatedCourse);
  } else {
    res.status(404).json({ message: 'Course not found' });
  }
};

// @desc    Delete a course
// @route   DELETE /api/courses/:id
// @access  Private/Admin
const deleteCourse = async (req, res) => {
  const course = await Course.findById(req.params.id);

  if (course) {
    await Course.deleteOne({ _id: course._id });
    res.json({ message: 'Course removed' });
  } else {
    res.status(404).json({ message: 'Course not found' });
  }
};

// @desc    Get AI generated lesson content for a module, cached in DB
// @route   POST /api/courses/:courseId/modules/:moduleId/lesson
// @access  Private
const getLessonContent = async (req, res) => {
  const { courseId, moduleId } = req.params;

  try {
    let course = await Course.findById(courseId);
    if (!course) {
      course = await LearningPath.findById(courseId);
    }

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    const moduleItem = course.modules.id(moduleId);
    if (!moduleItem) {
      return res.status(404).json({ message: 'Module not found' });
    }

    if (moduleItem.lessonContent) {
      return res.json({
        lessonContent: moduleItem.lessonContent,
        lessonGeneratedAt: moduleItem.lessonGeneratedAt
      });
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ message: 'Anthropic API key is not configured.' });
    }

    const promptText = `Generate a structured, professional lesson for the module "${moduleItem.title || moduleItem.moduleTitle}" in the category "${course.category}".
The lesson must include:
1. A clear explanation of the core concept.
2. 3-4 key takeaways/bullet points.
3. A practical, working JavaScript or React code example enclosed in standard markdown code block formatting (e.g. \`\`\`javascript ... \`\`\` or \`\`\`jsx ... \`\`\`). The code example should be fully functional so it can run directly in a browser-based Monaco editor sandbox.

Make the explanation highly engaging, fitting our cosmic/space-themed gamified aesthetic. Output the lesson in clean Markdown.`;

    const apiResponse = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 4000,
        messages: [{ role: 'user', content: promptText }]
      })
    });

    const result = await apiResponse.json();
    if (!apiResponse.ok) {
      return res.status(apiResponse.status || 500).json({ message: result.error?.message || 'Error calling Claude API' });
    }

    const content = result.content[0].text;
    moduleItem.lessonContent = content;
    moduleItem.lessonGeneratedAt = new Date();
    await course.save();

    res.json({
      lessonContent: content,
      lessonGeneratedAt: moduleItem.lessonGeneratedAt
    });
  } catch (error) {
    console.error('Error generating lesson:', error);
    res.status(500).json({ message: 'Server error generating lesson content', error: error.message });
  }
};

// @desc    Get inline tutor response for a lesson (streaming chat response)
// @route   POST /api/courses/:courseId/modules/:moduleId/tutor
// @access  Private
const getTutorResponse = async (req, res) => {
  const { courseId, moduleId } = req.params;
  const { messages } = req.body;

  try {
    let course = await Course.findById(courseId);
    if (!course) {
      course = await LearningPath.findById(courseId);
    }

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    const moduleItem = course.modules.id(moduleId);
    if (!moduleItem) {
      return res.status(404).json({ message: 'Module not found' });
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ message: 'Anthropic API key is not configured.' });
    }

    const systemPrompt = `You are a helpful and knowledgeable AI tutor inside the SkillTrack course platform.
You are helping the student with the course "${course.title}" and specifically the module "${moduleItem.title || moduleItem.moduleTitle}".
Answer the student's questions concisely and directly. If they ask for code examples, provide clean JavaScript or React snippets.
Keep your tone encouraging, gamified, and helpful. You are helping them level up their developer XP.`;

    const apiResponse = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 2000,
        system: systemPrompt,
        messages: messages,
        stream: true
      })
    });

    if (!apiResponse.ok) {
      const errRes = await apiResponse.json();
      return res.status(apiResponse.status || 500).json({ message: errRes.error?.message || 'Error from Claude API' });
    }

    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Transfer-Encoding', 'chunked');

    if (apiResponse.body.getReader) {
      const reader = apiResponse.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop();
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const dataStr = line.slice(6).trim();
            try {
              const parsed = JSON.parse(dataStr);
              if (parsed.type === 'content_block_delta' && parsed.delta?.text) {
                res.write(parsed.delta.text);
              }
            } catch (e) {}
          }
        }
      }
    } else {
      let buffer = '';
      for await (const chunk of apiResponse.body) {
        buffer += chunk.toString();
        const lines = buffer.split('\n');
        buffer = lines.pop();
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const dataStr = line.slice(6).trim();
            try {
              const parsed = JSON.parse(dataStr);
              if (parsed.type === 'content_block_delta' && parsed.delta?.text) {
                res.write(parsed.delta.text);
              }
            } catch (e) {}
          }
        }
      }
    }
    res.end();
  } catch (error) {
    console.error('Error streaming tutor response:', error);
    if (!res.headersSent) {
      res.status(500).json({ message: 'Server error streaming tutor response', error: error.message });
    } else {
      res.end();
    }
  }
};

export { 
  getCourses, getCourseById, createCourse, updateCourse, deleteCourse,
  getLessonContent, getTutorResponse 
};
