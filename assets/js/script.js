document.addEventListener('DOMContentLoaded', () => {
    const mindsetGrid = document.getElementById('mindset-grid');

    // Hardcoded data as fallback for file:// protocol where fetch is blocked by CORS
    const localData = [
        {
            "id": 1,
            "title": "DeepTech Mindset",
            "description": "Ability to comprehend new ideas, think abstract, brainstorm more, ask questions, be excited about new possibilities through Technology.",
            "category": "Mindset"
        },
        {
            "id": 2,
            "title": "Documentation",
            "description": "Understanding the importance of documentation in the development lifecycle to ensure maintainability and scalability.",
            "category": "Skill"
        },
        {
            "id": 3,
            "title": "Aesthetic Sense",
            "description": "Developing an eye for detail and design to create visually appealing and user-friendly interfaces.",
            "category": "Skill"
        },
        {
            "id": 4,
            "title": "Logic Execution",
            "description": "Transforming abstract requirements into concrete, functional, and efficient code logic.",
            "category": "Skill"
        },
        {
            "id": 5,
            "title": "Level-5 Leadership",
            "description": "Building enduring greatness through a paradoxical blend of personal humility and professional will.",
            "category": "Values"
        },
        {
            "id": 6,
            "title": "Innovation Training",
            "description": "Structured approaches to fostering creativity and generating breakthrough technological solutions.",
            "category": "Training"
        }
    ];

    // Try fetching first, but fall back to local data if it fails (e.g. CORS error)
    fetch('assets/data.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            renderMindsetCards(data);
        })
        .catch(error => {
            console.warn('Fetch failed (likely due to file:// protocol CORS), using local fallback data.', error);
            // Fallback to local data
            renderMindsetCards(localData);
        });

    function renderMindsetCards(data) {
        // Clear loading state
        mindsetGrid.innerHTML = '';

        data.forEach(item => {
            // Create card element
            const card = document.createElement('div');
            card.className = 'mindset-card';

            // Add content
            card.innerHTML = `
                <h3>
                    ${item.title}
                    <span class="category-tag">${item.category}</span>
                </h3>
                <p>${item.description}</p>
            `;

            // Append to grid
            mindsetGrid.appendChild(card);

            // Add fade-in animation
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            requestAnimationFrame(() => {
                card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            });
        });
    }

    // Optional: Add simple smooth scroll for nav links (handled by CSS scroll-behavior usually, but good for robust fallback)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});

