Document.addEventListener('DOMContentLoaded', () => {

    const gradientDatabase = {
        vibrant: [
            { name: 'Hyper Crimson', colors: ['#FF5F6D', '#FFC371'], css: 'linear-gradient(to right, #FF5F6D, #FFC371)' },
            { name: 'Limeade', colors: ['#A1FFCE', '#FAFFD1'], css: 'linear-gradient(to right, #A1FFCE, #FAFFD1)' },
            { name: 'Mango Pulp', colors: ['#F09819', '#EDDE5D'], css: 'linear-gradient(to right, #F09819, #EDDE5D)' },
            { name: 'Cosmic Fusion', colors: ['#ff00cc', '#333399'], css: 'linear-gradient(to right, #ff00cc, #333399)' }
        ],
        pastel: [
            { name: 'Peach', colors: ['#FFDEE9', '#B5FFFC'], css: 'linear-gradient(0deg, #FFDEE9 0%, #B5FFFC 100%)' },
            { name: 'Sweet Morning', colors: ['#FF5F6D', '#FFC371'], css: 'linear-gradient(to right, #FF5F6D, #FFC371)' },
            { name: 'Soft Lilac', colors: ['#e1eec3', '#f05053'], css: 'linear-gradient(to right, #e1eec3, #f05053)' }
        ],
        ocean: [
            { name: 'Deep Sea', colors: ['#2C3E50', '#4CA1AF'], css: 'linear-gradient(to right, #2C3E50, #4CA1AF)' },
            { name: 'Pacific Dream', colors: ['#34e89e', '#0f3443'], css: 'linear-gradient(to right, #34e89e, #0f3443)' },
            { name: 'Cool Blues', colors: ['#2193b0', '#6dd5ed'], css: 'linear-gradient(to right, #2193b0, #6dd5ed)' }
        ],
        sunset: [
            { name: 'Evening Sunshine', colors: ['#b92b27', '#1565C0'], css: 'linear-gradient(to right, #b92b27, #1565C0)' },
            { name: 'Sunset Glow', colors: ['#FF7E5F', '#FEB47B'], css: 'linear-gradient(to right, #FF7E5F, #FEB47B)' },
            { name: 'Fiery Orange', colors: ['#FF4E50', '#F9D423'], css: 'linear-gradient(to right, #FF4E50, #F9D423)' }
        ],
        forest: [
            { name: 'Sherwood Green', colors: ['#000000', '#5A5A5A'], css: 'linear-gradient(to right, #000000, #5A5A5A)' },
            { name: 'Mossy Path', colors: ['#3A6073', '#16222A'], css: 'linear-gradient(to right, #3A6073, #16222A)' },
            { name: 'Green & Blue', colors: ['#c2e59c', '#64b3f4'], css: 'linear-gradient(to right, #c2e59c, #64b3f4)' }
        ],
        royal: [
            { name: 'Royal Majesty', colors: ['#8A2387', '#E94057', '#F27121'], css: 'linear-gradient(to right, #8A2387, #E94057, #F27121)' },
            { name: 'King\'s Gold', colors: ['#D4AF37', '#B48811'], css: 'linear-gradient(to right, #D4AF37, #B48811)' },
            { name: 'Purple Heart', colors: ['#6a3093', '#a044ff'], css: 'linear-gradient(to right, #6a3093, #a044ff)' }
        ]
    };

    const grid = document.getElementById('gradientsGrid');
    const countSpan = document.getElementById('gradientCount');
    const searchBox = document.getElementById('searchBox');
    const categoryBtns = document.querySelectorAll('.category-btn');

    let allGradients = [];
    let currentCategory = 'all';

    function initialize() {
        // Flatten the database into a single array
        allGradients = Object.keys(gradientDatabase).flatMap(category => 
            gradientDatabase[category].map(gradient => ({ ...gradient, category }))
        );

        countSpan.textContent = allGradients.length;
        displayGradients(allGradients);
        setupEventListeners();
    }

    function displayGradients(gradients) {
        grid.innerHTML = '';
        if (gradients.length === 0) {
            grid.innerHTML = '<p class="loading">No gradients found.</p>';
            return;
        }

        gradients.forEach(gradient => {
            const card = document.createElement('div');
            card.className = 'gradient-card';
            
            let colorsHtml = '';
            gradient.colors.forEach(color => {
                colorsHtml += `<div class="color-chip" style="background-color: ${color};"></div>`;
            });
            colorsHtml += `<span class="color-hex">${gradient.colors.join(' &rarr; ')}</span>`;

            card.innerHTML = `
                <div class="gradient-preview" style="background: ${gradient.css};"></div>
                <div class="gradient-info">
                    <h3 class="gradient-name">${gradient.name}</h3>
                    <div class="gradient-colors">${colorsHtml}</div>
                </div>
            `;

            card.addEventListener('click', () => openModal(gradient));
            grid.appendChild(card);
        });
    }
    
    function setupEventListeners() {
        categoryBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                categoryBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentCategory = btn.dataset.category;
                filterAndSearch();
            });
        });

        searchBox.addEventListener('input', filterAndSearch);

        document.getElementById('closeModal').addEventListener('click', closeModal);
        document.getElementById('gradientModal').addEventListener('click', (e) => {
            if (e.target.id === 'gradientModal') closeModal();
        });
    }

    function filterAndSearch() {
        const searchTerm = searchBox.value.toLowerCase();
        
        let filteredGradients = currentCategory === 'all' 
            ? allGradients 
            : allGradients.filter(g => g.category === currentCategory);

        if (searchTerm) {
            filteredGradients = filteredGradients.filter(g => 
                g.name.toLowerCase().includes(searchTerm) || 
                g.colors.some(color => color.toLowerCase().includes(searchTerm))
            );
        }
        
        displayGradients(filteredGradients);
    }
    
    // Modal Logic
    const modal = document.getElementById('gradientModal');
    function openModal(gradient) {
        document.getElementById('modalGradientName').textContent = gradient.name;
        document.getElementById('modalGradientPreview').style.background = gradient.css;
        document.getElementById('modalGradientColors').textContent = gradient.colors.join(', ');
        const cssCode = `background: ${gradient.colors[0]};\nbackground: ${gradient.css};`;
        document.getElementById('modalGradientCss').textContent = cssCode;
        modal.style.display = 'flex';

        document.getElementById('copyCssBtn').onclick = () => {
            navigator.clipboard.writeText(cssCode).then(() => {
                const btn = document.getElementById('copyCssBtn');
                btn.textContent = 'Copied!';
                setTimeout(() => { btn.textContent = 'Copy CSS Code'; }, 2000);
            });
        };
    }

    function closeModal() {
        modal.style.display = 'none';
    }

    initialize();
});
