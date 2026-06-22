import { courses } from "@/data/courses";

const courseExtras = {
  1: {
    subtitle:
      "A comprehensive guide to UI/UX — from Figma basics to full design systems, user research, and shipping production-ready interfaces.",
    category: "Design",
    level: "Beginner",
    lastUpdated: "May 2025",
    language: "English",
    originalPrice: 199.99,
    instructorMeta: {
      designation: "Senior UX Designer & Design Systems Lead",
      bio: "Sarah has shipped design systems for Fortune 500 companies and taught over 60,000 students. She specialises in bridging the gap between design and engineering.",
      rating: 4.9,
      totalStudents: 60000,
      totalCourses: 8,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&face",
    },
    highlights: [
      "Certificate of Completion",
      "Lifetime Access",
      "180+ Lessons",
      "Mobile & TV Access",
      "Downloadable Figma Files",
      "Live Q&A Sessions",
    ],
    curriculum: [
      { id: 1, title: "Introduction to UI/UX", lessons: 3, duration: "40 min", items: [{ type: "video", title: "Welcome & Course Overview", duration: "10 min" }, { type: "video", title: "Design Thinking Process", duration: "20 min" }, { type: "doc", title: "Figma Setup Guide", duration: "10 min" }] },
      { id: 2, title: "Figma Fundamentals", lessons: 5, duration: "1h 50min", items: [{ type: "video", title: "Frames, Components & Variants", duration: "35 min" }, { type: "video", title: "Auto Layout Deep Dive", duration: "40 min" }, { type: "doc", title: "Component Library Exercise", duration: "35 min" }] },
      { id: 3, title: "User Research & Wireframing", lessons: 6, duration: "2h 30min", items: [{ type: "video", title: "User Interviews & Personas", duration: "45 min" }, { type: "video", title: "Low-fi Wireframing", duration: "40 min" }, { type: "doc", title: "Research Report Template", duration: "65 min" }] },
      { id: 4, title: "Visual Design Principles", lessons: 7, duration: "3h 00min", items: [{ type: "video", title: "Typography & Colour Theory", duration: "50 min" }, { type: "video", title: "Spacing & Grid Systems", duration: "45 min" }, { type: "doc", title: "Brand Style Guide Project", duration: "85 min" }] },
      { id: 5, title: "Prototyping & Handoff", lessons: 5, duration: "2h 10min", items: [{ type: "video", title: "Interactive Prototypes in Figma", duration: "40 min" }, { type: "video", title: "Dev Handoff with Inspect", duration: "35 min" }, { type: "doc", title: "Capstone: Mobile App Design", duration: "55 min" }] },
    ],
    reviews: [
      { id: 1, name: "Aisha Bello", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&face", rating: 5, date: "May 2025", comment: "The best design course I've taken. Sarah's Figma walkthroughs are detailed and practical. I landed my first UX role within 3 months of finishing." },
      { id: 2, name: "Tom Richards", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&face", rating: 5, date: "April 2025", comment: "Incredible depth on design systems and auto-layout. The capstone project was a real portfolio piece — exactly what I needed." },
      { id: 3, name: "Meera Nair", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&face", rating: 4, date: "March 2025", comment: "Very comprehensive. Would love even more content on mobile-first design, but overall this is a 5-star course." },
    ],
  },
  2: {
    subtitle:
      "Master Python for data science and ML — Pandas, NumPy, Scikit-learn, and real-world projects from EDA to model deployment.",
    category: "Data Science",
    level: "Intermediate",
    lastUpdated: "June 2025",
    language: "English",
    originalPrice: 199.99,
    instructorMeta: {
      designation: "Data Scientist & Python Instructor",
      bio: "Jose has trained over 250,000 students in Python and data science. A former hedge fund quantitative analyst, he brings real-world financial and ML experience to every lesson.",
      rating: 4.8,
      totalStudents: 250000,
      totalCourses: 15,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&face",
    },
    highlights: [
      "Certificate of Completion",
      "Lifetime Access",
      "250+ Lessons",
      "Jupyter Notebooks Included",
      "Mobile & TV Access",
      "Real Dataset Projects",
    ],
    curriculum: [
      { id: 1, title: "Python Crash Course", lessons: 4, duration: "1h 20min", items: [{ type: "video", title: "Python Basics", duration: "30 min" }, { type: "video", title: "Data Structures", duration: "30 min" }, { type: "doc", title: "Python Cheat Sheet", duration: "20 min" }] },
      { id: 2, title: "NumPy & Pandas", lessons: 8, duration: "3h 30min", items: [{ type: "video", title: "NumPy Arrays & Broadcasting", duration: "45 min" }, { type: "video", title: "Pandas DataFrames", duration: "60 min" }, { type: "doc", title: "EDA Notebook Project", duration: "105 min" }] },
      { id: 3, title: "Data Visualisation", lessons: 5, duration: "2h 00min", items: [{ type: "video", title: "Matplotlib Essentials", duration: "40 min" }, { type: "video", title: "Seaborn Plots", duration: "40 min" }, { type: "doc", title: "Dashboard Challenge", duration: "40 min" }] },
      { id: 4, title: "Machine Learning with Scikit-learn", lessons: 10, duration: "5h 00min", items: [{ type: "video", title: "Supervised Learning Overview", duration: "60 min" }, { type: "video", title: "Model Evaluation & CV", duration: "70 min" }, { type: "doc", title: "ML Project: Housing Prices", duration: "170 min" }] },
      { id: 5, title: "Deep Learning Intro", lessons: 6, duration: "3h 10min", items: [{ type: "video", title: "Neural Networks from Scratch", duration: "55 min" }, { type: "video", title: "TensorFlow Keras Basics", duration: "60 min" }, { type: "doc", title: "Image Classifier Project", duration: "75 min" }] },
    ],
    reviews: [
      { id: 1, name: "James Okafor", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&face", rating: 5, date: "May 2025", comment: "Best Python/DS course out there. Jose covers both the theory and the practical side without ever being boring. The ML section alone is worth 5 stars." },
      { id: 2, name: "Priya Sharma", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop&face", rating: 5, date: "April 2025", comment: "I went from knowing zero Python to passing my data analyst interview. The Pandas module is the clearest I've ever seen." },
      { id: 3, name: "Lucas Weber", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&face", rating: 4, date: "March 2025", comment: "Extremely thorough. Would love a dedicated section on model deployment but overall this is an exceptional course." },
    ],
  },
};

function buildFallbackExtras(course) {
  return {
    subtitle: course.description,
    category: course.category,
    level: course.difficulty,
    lastUpdated: "June 2025",
    language: "English",
    originalPrice: Math.round(course.price * 2.2),
    instructorMeta: {
      designation: "Expert Instructor",
      bio: `${course.instructor} is an industry expert with years of hands-on experience and has helped thousands of students master ${course.category}.`,
      rating: course.rating,
      totalStudents: course.students,
      totalCourses: 5,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&face",
    },
    highlights: [
      "Certificate of Completion",
      "Lifetime Access",
      `${course.duration * 4}+ Lessons`,
      "Mobile & TV Access",
      "Downloadable Resources",
      "Community Access",
    ],
    curriculum: [
      { id: 1, title: "Getting Started", lessons: 3, duration: "45 min", items: [{ type: "video", title: "Course Overview", duration: "15 min" }, { type: "video", title: "Environment Setup", duration: "20 min" }, { type: "doc", title: "Resource Pack", duration: "10 min" }] },
      { id: 2, title: "Core Concepts", lessons: 6, duration: "2h 30min", items: [{ type: "video", title: "Fundamentals Part 1", duration: "40 min" }, { type: "video", title: "Fundamentals Part 2", duration: "45 min" }, { type: "doc", title: "Practice Exercises", duration: "65 min" }] },
      { id: 3, title: "Intermediate Topics", lessons: 8, duration: "3h 20min", items: [{ type: "video", title: "Advanced Techniques", duration: "60 min" }, { type: "video", title: "Real-world Patterns", duration: "55 min" }, { type: "doc", title: "Mini Project", duration: "85 min" }] },
      { id: 4, title: "Advanced & Projects", lessons: 7, duration: "4h 00min", items: [{ type: "video", title: "Capstone Introduction", duration: "30 min" }, { type: "video", title: "Building the Project", duration: "90 min" }, { type: "doc", title: "Final Project & Review", duration: "120 min" }] },
    ],
    reviews: [
      { id: 1, name: "Alex Morgan", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&face", rating: 5, date: "May 2025", comment: `One of the best ${course.category} courses available. Highly recommend for anyone looking to level up their skills.` },
      { id: 2, name: "Sofia Martins", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&face", rating: 5, date: "April 2025", comment: "Clear, well-structured, and packed with practical content. The instructor explains everything perfectly." },
      { id: 3, name: "Ravi Patel", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&face", rating: 4, date: "March 2025", comment: "Great course overall. Content is up to date and projects are genuinely useful for building a portfolio." },
    ],
  };
}

/**
 * getCourseDetail(id)
 * Merges the base course card data from courses.js with the
 * per-course extended data (curriculum, reviews, instructor bio, etc.)
 *
 * Usage in your detail page:
 *   const course = getCourseDetail(params.id);
 */
export function getCourseDetail(id) {
  const numId = Number(id);
  const base = courses.find((c) => c.id === numId);
  if (!base) return null;

  const extras = courseExtras[numId] ?? buildFallbackExtras(base);

  // Related = same category, excluding current, max 4
  const related = courses
    .filter((c) => c.category === base.category && c.id !== numId)
    .slice(0, 4);

  return {
    // ── from courses.js ──────────────────────────────────
    id: base.id,
    title: base.title,
    image: base.image,
    badge: base.badge,
    rating: base.rating,
    ratingCount: Math.round(base.students * 0.42),
    students: base.students,
    duration: `${base.duration} Hours`,
    price: base.price,
    instructor: {
      name: base.instructor,
      ...extras.instructorMeta,
    },
    // ── from courseExtras / fallback ─────────────────────
    subtitle: extras.subtitle,
    category: extras.category,
    level: extras.level,
    lastUpdated: extras.lastUpdated,
    language: extras.language,
    originalPrice: extras.originalPrice,
    highlights: extras.highlights,
    curriculum: extras.curriculum,
    reviews: extras.reviews,
    relatedCourses: related,
  };
}