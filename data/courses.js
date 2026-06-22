export const categories = ["All", "Design", "Data Science", "Development", "Cloud", "Marketing", "Business"];
export const difficulties = ["All", "Beginner", "Intermediate", "Advanced"];
export const durations = ["All", "0-20h", "20-40h", "40-60h", "60h+"];
export const priceRanges = ["All", "Under $50", "$50-$80", "$80-$100", "$100+"];
export const sortOptions = ["Most Popular", "Highest Rated", "Price: Low to High", "Price: High to Low", "Newest"];

export const courses = [
  { id: 1, title: "The Complete UI/UX Design Bootcamp", description: "Master Figma, design systems, and user research to build stunning, user-centered products.", category: "Design", difficulty: "Beginner", instructor: "Sarah Johnson", rating: 4.9, students: 12400, duration: 42, price: 89, image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop", badge: "Bestseller" },
  { id: 2, title: "Python for Data Science & Machine Learning", description: "Learn Python, Pandas, NumPy, and build real-world ML models from scratch.", category: "Data Science", difficulty: "Intermediate", instructor: "Jose Portilla", rating: 4.8, students: 34100, duration: 65, price: 94, image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&h=400&fit=crop", badge: "Hot" },
  { id: 3, title: "React & Node.js — Full Stack Development", description: "Build and deploy modern full stack apps with React, Node, Express and MongoDB.", category: "Development", difficulty: "Intermediate", instructor: "Dr. Angela Yu", rating: 4.9, students: 28700, duration: 55, price: 79, image: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=600&h=400&fit=crop", badge: "New" },
  { id: 4, title: "AWS Cloud Practitioner — Zero to Hero", description: "Get certified with hands-on AWS labs covering EC2, S3, Lambda and IAM.", category: "Cloud", difficulty: "Beginner", instructor: "Stéphane Maarek", rating: 4.7, students: 19200, duration: 38, price: 69, image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop", badge: "Trending" },
  { id: 5, title: "Digital Marketing Masterclass", description: "SEO, social media, email marketing and analytics to grow any brand online.", category: "Marketing", difficulty: "Beginner", instructor: "Phil Ebiner", rating: 4.6, students: 15800, duration: 28, price: 49, image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop", badge: "Bestseller" },
  { id: 6, title: "Advanced JavaScript Concepts", description: "Deep dive into closures, async/await, prototypes and the JS event loop.", category: "Development", difficulty: "Advanced", instructor: "Andrei Neagoie", rating: 4.9, students: 21300, duration: 26, price: 84, image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=600&h=400&fit=crop", badge: "Hot" },
  { id: 7, title: "Data Visualization with Tableau", description: "Create interactive dashboards and tell compelling stories with your data.", category: "Data Science", difficulty: "Intermediate", instructor: "Maven Analytics", rating: 4.7, students: 9800, duration: 18, price: 59, image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop", badge: "New" },
  { id: 8, title: "UI Design with Figma — Advanced", description: "Auto-layout, variants, prototyping and design systems at scale.", category: "Design", difficulty: "Advanced", instructor: "Daniel Walter Scott", rating: 4.8, students: 7600, duration: 22, price: 99, image: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=600&h=400&fit=crop", badge: "Trending" },
  { id: 9, title: "Azure Solutions Architect Certification", description: "Prepare for AZ-305 with hands-on labs and real exam-style practice tests.", category: "Cloud", difficulty: "Advanced", instructor: "Scott Duffy", rating: 4.6, students: 5400, duration: 48, price: 109, image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&h=400&fit=crop", badge: "Hot" },
  { id: 10, title: "Business Strategy Fundamentals", description: "Frameworks for competitive analysis, growth strategy and decision making.", category: "Business", difficulty: "Beginner", instructor: "Chris Croft", rating: 4.5, students: 6700, duration: 14, price: 39, image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop", badge: "New" },
  { id: 11, title: "Node.js API Development Masterclass", description: "Build secure, scalable REST APIs with Node, Express and JWT auth.", category: "Development", difficulty: "Intermediate", instructor: "Jonas Schmedtmann", rating: 4.9, students: 16500, duration: 32, price: 89, image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop", badge: "Bestseller" },
  { id: 12, title: "Deep Learning with TensorFlow", description: "Build, train and deploy neural networks for vision and NLP tasks.", category: "Data Science", difficulty: "Advanced", instructor: "Daniel Bourke", rating: 4.8, students: 11200, duration: 58, price: 119, image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop", badge: "Trending" },
];

export const featuredCourses = courses.filter((c) =>
  ["Bestseller", "Hot", "Trending"].includes(c.badge)
);

export const stats = [
  { label: "Active Students", value: "120K+" },
  { label: "Expert Instructors", value: "350+" },
  { label: "Courses Available", value: "1,200+" },
  { label: "Avg. Rating", value: "4.8/5" },
];