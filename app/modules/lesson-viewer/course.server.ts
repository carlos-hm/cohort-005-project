/**
 * The lesson page's reads and writes for course structure and lesson
 * progress: the course with its modules, a lesson, a learner's progress and
 * last watch position.
 */
export {
  calculateWatchProgress,
  flattenCourseLessons,
  getCommentById,
  getCourseWithDetails,
  getLastWatchPosition,
  getLessonById,
  getLessonProgress,
  getLessonProgressForCourse,
  getModuleById,
  getUserById,
  markLessonComplete,
  markLessonInProgress,
} from "./lib/course.server";
