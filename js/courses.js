// Course data mapping for accurate filtering
const courseData = {
    'HTML Course for Beginners': { category: 'Web Development', level: 'Beginner', price: 0 },
    'Front End Development-CSS': { category: 'Web Development', level: 'Beginner', price: 199 },
    'Introduction to JavaScript': { category: 'Web Development', level: 'Beginner', price: 0 },
    'Python Programming': { category: 'Programming', level: 'Beginner', price: 299 },
    'SQL for Data Science': { category: 'Data Science', level: 'Intermediate', price: 0 },
    'ChatGPT for Beginners': { category: 'AI', level: 'Beginner', price: 0 },
    'AWS for Beginners': { category: 'Cloud Computing', level: 'Beginner', price: 0 },
    'Microsoft Azure Essentials': { category: 'Cloud Computing', level: 'Intermediate', price: 149 },
    'Introduction to MS Excel': { category: 'Business', level: 'Beginner', price: 0 },
    'Statistics For Data Science': { category: 'Data Science', level: 'Intermediate', price: 299 },
    'Java Programming': { category: 'Programming', level: 'Beginner', price: 0 },
    'C for Beginners': { category: 'Programming', level: 'Beginner', price: 0 },
    'React JS Masterclass': { category: 'Web Development', level: 'Intermediate', price: 399 },
    'Node.js Fundamentals': { category: 'Web Development', level: 'Beginner', price: 0 },
    'Docker & Kubernetes Basics': { category: 'Cloud Computing', level: 'Intermediate', price: 0 },
    'Cyber Security Essentials': { category: 'Cyber Security', level: 'Advanced', price: 499 },
    'MongoDB Database Design': { category: 'Database', level: 'Beginner', price: 0 },
    'Machine Learning with Python': { category: 'AI', level: 'Advanced', price: 599 },
    'Digital Marketing Fundamentals': { category: 'Marketing', level: 'Beginner', price: 0 },
    'Blockchain Technology Basics': { category: 'Blockchain', level: 'Intermediate', price: 0 }
};

// Initialize course cards with proper data attributes
function initializeCourses() {
    const courseCards = document.querySelectorAll('#coursesContainer > div');
    
    courseCards.forEach(card => {
        const titleElement = card.querySelector('h5');
        if (titleElement) {
            const title = titleElement.textContent.trim();
            const data = courseData[title];
            
            if (data) {
                card.setAttribute('data-category', data.category);
                card.setAttribute('data-level', data.level);
                card.setAttribute('data-price', data.price);
            }
        }
    });
}

// Filter courses based on search and dropdown selections
function filterCourses() {
    const category = document.getElementById('categoryFilter').value;
    const level = document.getElementById('levelFilter').value;
    const price = document.getElementById('priceFilter').value;
    const search = document.getElementById('searchInput').value.toLowerCase();

    const courseCards = document.querySelectorAll('#coursesContainer > div');
    let visibleCount = 0;

    courseCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        const cardLevel = card.getAttribute('data-level');
        const cardPrice = card.getAttribute('data-price');
        const cardTitle = card.querySelector('h5')?.textContent.toLowerCase() || '';

        const matchCategory = category === 'all' || cardCategory === category;
        const matchLevel = level === 'all' || cardLevel === level;
        const matchPrice = price === 'all' || 
                          (price === 'free' && cardPrice === '0') || 
                          (price === 'paid' && cardPrice !== '0');
        const matchSearch = search === '' || cardTitle.includes(search);

        if (matchCategory && matchLevel && matchPrice && matchSearch) {
            card.style.display = 'block';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });

    updateResultCount(visibleCount);
}

// Update result count display
function updateResultCount(count) {
    const resultText = count === 0 ? 'No courses found' : 
                      count === 1 ? 'Showing 1 course' : 
                      `Showing ${count} courses`;
    document.getElementById('resultCount').textContent = resultText;
}

// Filter by category from category cards
function filterByCategory(category) {
    document.getElementById('categoryFilter').value = category;
    document.getElementById('levelFilter').value = 'all';
    document.getElementById('priceFilter').value = 'all';
    document.getElementById('searchInput').value = '';
    filterCourses();
    document.getElementById('coursesSection').scrollIntoView({ behavior: 'smooth' });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeCourses();
    const courseCards = document.querySelectorAll('#coursesContainer > div');
    updateResultCount(courseCards.length);
});
