// Curated Skills Data (Focused on Software/Front-End Engineering)
const skills = {
    "Languages": ["JavaScript", "Python", "Java", "C++", "C#", "Rust", "Bash", "Regex"],
    "Web & API Technologies": ["Angular", "Node.js", "PostGraphile", "Relay", "TypeScript", "HTML5/CSS3"],
    "Databases": ["PostgreSQL", "MongoDB", "SQLite", "Redis"],
    "Cloud & Containers": ["AWS", "Azure", "GCP", "Docker", "Podman", "WSL"],
    "Infrastructure & Security": ["Linux", "SELinux", "OpenSCAP", "Ansible", "Nginx"]
};

// Populate Skills Accordions
document.addEventListener("DOMContentLoaded", () => {
    const skillsContainer = document.getElementById('skills-container');

    Object.keys(skills).forEach(category => {
        // Create container card
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'bg-white p-5 rounded-xl shadow-sm border border-gray-100';

        // Create Title and SVG Arrow
        const categoryTitle = document.createElement('h3');
        categoryTitle.className = 'skill-category text-lg font-bold flex justify-between items-center text-gray-900';
        categoryTitle.innerHTML = `
            ${category} 
            <svg class="arrow w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"></path>
            </svg>
        `;

        // Create unordered list for skills
        const skillList = document.createElement('ul');
        skillList.className = 'skill-list space-y-1.5 text-gray-600 text-sm pl-3 border-l-2 border-blue-100 ml-1 font-medium';

        // Populate list items
        skills[category].forEach(skill => {
            const listItem = document.createElement('li');
            listItem.textContent = skill;
            skillList.appendChild(listItem);
        });

        // Append to DOM
        categoryDiv.appendChild(categoryTitle);
        categoryDiv.appendChild(skillList);
        skillsContainer.appendChild(categoryDiv);

        // Accordion Toggle Event Listener
        categoryTitle.addEventListener('click', () => {
            categoryTitle.parentElement.classList.toggle('open');
            skillList.classList.toggle('open');
        });
    });
});
