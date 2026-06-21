/**
 * CodeCraftHub - Simple Course Management REST API
 * -------------------------------------------------
 * Features:
 * - CRUD operations using Express
 * - File-based storage (courses.json)
 * - Input validation
 * - Auto ID generation
 * - Error handling
 */

const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;

// Middleware to parse JSON request bodies
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

// Path to JSON file
const DATA_FILE = path.join(__dirname, "courses.json");

/**
 * Helper Function: Ensure file exists
 * If courses.json does not exist, create it with empty array []
 */
function ensureFileExists() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
      console.log("courses.json created successfully");
    }
  } catch (error) {
    console.error("Error creating file:", error);
  }
}

/**
 * Helper Function: Read data from file
 */
function readCourses() {
  try {
    const data = fs.readFileSync(DATA_FILE, "utf8");
    return JSON.parse(data);
  } catch (error) {
    throw new Error("Failed to read courses file");
  }
}

/**
 * Helper Function: Write data to file
 */
function writeCourses(data) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  } catch (error) {
    throw new Error("Failed to write courses file");
  }
}

/**
 * Validation helper for course data
 */
function validateCourse(course) {
  const validStatuses = ["Not Started", "In Progress", "Completed"];

  if (
    !course.name ||
    !course.description ||
    !course.target_date ||
    !course.status
  ) {
    return "All fields (name, description, target_date, status) are required";
  }

  if (!validStatuses.includes(course.status)) {
    return "Invalid status. Must be: Not Started, In Progress, or Completed";
  }

  // Basic date format check (YYYY-MM-DD)
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(course.target_date)) {
    return "Invalid date format. Use YYYY-MM-DD";
  }

  return null;
}

/* ===========================
   ROUTES - REST API ENDPOINTS
=========================== */

/**
 * GET /api/courses
 * Get all courses
 */
app.get("/api/courses", (req, res) => {
  try {
    const courses = readCourses();
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/courses/:id
 * Get a single course by ID
 */
app.get("/api/courses/:id", (req, res) => {
  try {
    const courses = readCourses();
    const course = courses.find((c) => c.id === parseInt(req.params.id));

    if (!course) {
      return res.status(404).json({ error: "Course not found" });
    }

    res.json(course);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST /api/courses
 * Create a new course
 */
app.post("/api/courses", (req, res) => {
  try {
    const error = validateCourse(req.body);
    if (error) {
      return res.status(400).json({ error });
    }

    const courses = readCourses();

    // Auto-generate ID
    const newId = courses.length > 0 ? courses[courses.length - 1].id + 1 : 1;

    const newCourse = {
      id: newId,
      name: req.body.name,
      description: req.body.description,
      target_date: req.body.target_date,
      status: req.body.status,
      created_at: new Date().toISOString(),
    };

    courses.push(newCourse);
    writeCourses(courses);

    res.status(201).json(newCourse);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * PUT /api/courses/:id
 * Update entire course
 */
app.put("/api/courses/:id", (req, res) => {
  try {
    const error = validateCourse(req.body);
    if (error) {
      return res.status(400).json({ error });
    }

    const courses = readCourses();
    const index = courses.findIndex((c) => c.id === parseInt(req.params.id));

    if (index === -1) {
      return res.status(404).json({ error: "Course not found" });
    }

    courses[index] = {
      ...courses[index],
      name: req.body.name,
      description: req.body.description,
      target_date: req.body.target_date,
      status: req.body.status,
    };

    writeCourses(courses);

    res.json(courses[index]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * DELETE /api/courses/:id
 * Delete a course
 */
app.delete("/api/courses/:id", (req, res) => {
  try {
    const courses = readCourses();
    const filteredCourses = courses.filter(
      (c) => c.id !== parseInt(req.params.id),
    );

    if (courses.length === filteredCourses.length) {
      return res.status(404).json({ error: "Course not found" });
    }

    writeCourses(filteredCourses);

    res.json({ message: "Course deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/courses/stats
 * Returns statistics about all courses
 */
app.get("/api/courses/stats", (req, res) => {
  try {
    const courses = readCourses();

    // Total number of courses
    const totalCourses = courses.length;

    // Count courses by status
    const statusCounts = {
      "Not Started": 0,
      "In Progress": 0,
      Completed: 0,
    };

    // Loop through courses and count statuses
    courses.forEach((course) => {
      if (statusCounts.hasOwnProperty(course.status)) {
        statusCounts[course.status]++;
      }
    });

    // Send response
    res.json({
      total_courses: totalCourses,
      status_counts: statusCounts,
    });
  } catch (error) {
    res.status(500).json({
      error: "Failed to generate statistics",
      details: error.message,
    });
  }
});

/* ===========================
   START SERVER
=========================== */

// Ensure JSON file exists before starting server
ensureFileExists();

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
