
import './style.css';

// Select the main application container
const app = document.querySelector('#app');

// Create the dashboard
app.innerHTML = `
  <div class="app-layout">

    <!-- Sidebar -->
    <aside class="sidebar">

      <a href="#" class="brand">
        <span class="brand-icon">T</span>
        <span>TRENSIDA</span>
      </a>

      <div class="sidebar-section">
        <p class="sidebar-heading">WORKSPACE</p>

        <nav class="navigation">
          <a href="#" class="nav-link active" data-page="overview">
            <span class="nav-icon">◫</span>
            <span>Overview</span>
          </a>

          <a href="#" class="nav-link" data-page="market">
            <span class="nav-icon">↗</span>
            <span>Market Research</span>
          </a>

          <a href="#" class="nav-link" data-page="buyer">
            <span class="nav-icon">◎</span>
            <span>Buyer Intent Radar</span>
          </a>

          <a href="#" class="nav-link" data-page="discussion">
            <span class="nav-icon">☷</span>
            <span>Discussion Finder</span>
          </a>
        </nav>
      </div>

      <div class="sidebar-section">
        <p class="sidebar-heading">AI TOOLS</p>

        <nav class="navigation">
          <a href="#" class="nav-link" data-page="content">
            <span class="nav-icon">✧</span>
            <span>Content Studio</span>
          </a>

          <a href="#" class="nav-link" data-page="competitor">
            <span class="nav-icon">⌘</span>
            <span>Competitor Gaps</span>
          </a>

          <a href="#" class="nav-link" data-page="pain">
            <span class="nav-icon">♡</span>
            <span>Customer Pain Points</span>
          </a>

          <a href="#" class="nav-link" data-page="growth">
            <span class="nav-icon">↗</span>
            <span>Growth Assistant</span>
          </a>
        </nav>
      </div>

      <div class="sidebar-bottom">
        <a href="#" class="nav-link" data-page="settings">
          <span class="nav-icon">⚙</span>
          <span>Settings</span>
        </a>

        <div class="sidebar-footer">
          <div class="footer-avatar">T</div>

          <div>
            <strong>Trensida</strong>
            <small>Free workspace</small>
          </div>
        </div>
      </div>

    </aside>

    <!-- Main content -->
    <main class="main-content">

      <header class="topbar">
        <div>
          <p class="breadcrumb">Workspace / Overview</p>
        </div>

        <div class="topbar-right">
          <span class="status-dot"></span>
          <span class="topbar-status">Your workspace</span>
        </div>
      </header>

      <div class="dashboard-content">

        <!-- Welcome section -->
        <section class="welcome-section">

          <div>
            <span class="welcome-label">
              AI-POWERED MARKET INTELLIGENCE
            </span>

            <h1>
              Discover your next
              <span>market opportunity.</span>
            </h1>

            <p class="welcome-description">
              Research markets, discover customer needs and
              create content that connects with your audience.
            </p>
          </div>

        </section>

        <!-- Search section -->
        <section class="search-section">

          <label for="market-search">
            What do you want to research today?
          </label>

          <div class="search-box">

            <span class="search-icon">⌕</span>

            <input
              type="text"
              id="market-search"
              placeholder="Enter a product, service or keyword..."
            />

            <button id="search-button">
              Explore Market
              <span>→</span>
            </button>

          </div>

          <p class="search-hint" id="search-message">
            Example: skincare products, real estate, digital marketing
          </p>

        </section>

        <!-- Tools section -->
        <section class="tools-section">

          <div class="section-heading">
            <div>
              <h2>Explore your tools</h2>
              <p>Everything you need to understand your market.</p>
            </div>

            <span class="tools-label">8 TOOLS</span>
          </div>

          <div class="tools-grid">

            
<article class="tool-card" data-page="market">
  <div class="tool-icon purple">↗</div>
  <h3>Market Research</h3>
  <p>
    Discover trending keywords, products and market opportunities.
  </p>
  <a href="#" data-page="market">Explore tool →</a>
</article>

<article class="tool-card" data-page="buyer">
  <div class="tool-icon pink">◎</div>
  <h3>Buyer Intent Radar</h3>
  <p>
    Find public conversations showing potential buying interest.
  </p>
  <a href="#" data-page="buyer">Explore tool →</a>
</article>

<article class="tool-card" data-page="discussion">
  <div class="tool-icon blue">☷</div>
  <h3>Discussion Finder</h3>
  <p>
    Discover relevant discussions across social platforms.
  </p>
  <a href="#" data-page="discussion">Explore tool →</a>
</article>

<article class="tool-card" data-page="content">
  <div class="tool-icon orange">✧</div>
  <h3>AI Content Studio</h3>
  <p>
    Create engaging posts, headlines, hashtags and articles.
  </p>
  <a href="#" data-page="content">Explore tool →</a>
</article>

<article class="tool-card" data-page="competitor">
  <div class="tool-icon green">⌘</div>
  <h3>Competitor Gaps</h3>
  <p>
    Identify content opportunities your competitors may be missing.
  </p>
  <a href="#" data-page="competitor">Explore tool →</a>
</article>

<article class="tool-card" data-page="pain">
  <div class="tool-icon yellow">♡</div>
  <h3>Customer Pain Points</h3>
  <p>
    Understand customer questions, frustrations and needs.
  </p>
  <a href="#" data-page="pain">Explore tool →</a>
</article>

<article class="tool-card" data-page="growth">
  <div class="tool-icon purple">✦</div>
  <h3>Growth Assistant</h3>
  <p>
    Generate practical organic marketing and content ideas.
  </p>
  <a href="#" data-page="growth">Explore tool →</a>
</article>

<article class="tool-card" data-page="content">
  <div class="tool-icon blue">↗</div>
  <h3>Content Repurposing</h3>
  <p>
    Transform existing content into new platform formats.
  </p>
  <a href="#" data-page="content">Explore tool →</a>
</article>


          </div>

        </section>

        <footer class="dashboard-footer">
          <p>
            TRENSIDA © 2026
          </p>

          <p>
            Discover Trends. Find Customers. Create Demand.
          </p>
        </footer>

      </div>

    </main>

  </div>
`;

// Handle market search
const searchButton = document.querySelector('#search-button');
const searchInput = document.querySelector('#market-search');
const searchMessage = document.querySelector('#search-message');

function handleSearch() {
  const keyword = searchInput.value.trim();

  if (!keyword) {
    searchMessage.textContent = 'Please enter a product, service or keyword.';
    searchMessage.classList.add('message-error');
    return;
  }

  searchMessage.classList.remove('message-error');

  searchMessage.textContent =
    `You entered "${keyword}". The research engine will be connected in a later development stage.`;
}

searchButton.addEventListener('click', handleSearch);

searchInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    handleSearch();
  }
});


// ========================================
// TRENSIDA PAGE NAVIGATION
// ========================================

// Store information about each workspace
const pages = {
  overview: {
    title: 'Overview',
    description: 'Your market intelligence workspace.',
    heading: 'Welcome to Trensida',
    message: 'Discover trends, understand customers and find new market opportunities.'
  },

  market: {
    title: 'Market Research',
    description: 'Understand markets and discover opportunities.',
    heading: 'Explore your market',
    message: 'Research products, keywords, market demand and emerging trends.'
  },

  buyer: {
    title: 'Buyer Intent Radar',
    description: 'Discover people showing potential buying interest.',
    heading: 'Find potential customers',
    message: 'Discover public conversations and buying signals that can help you identify potential customers.'
  },

  discussion: {
    title: 'Discussion Finder',
    description: 'Explore conversations happening across the internet.',
    heading: 'Find relevant discussions',
    message: 'Discover public discussions related to your products, services and target keywords.'
  },

  content: {
    title: 'Content Studio',
    description: 'Create useful marketing content with AI.',
    heading: 'Create content that connects',
    message: 'Generate social media posts, headlines, hashtags and search-friendly articles.'
  },

  competitor: {
    title: 'Competitor Gaps',
    description: 'Discover opportunities in competitor content.',
    heading: 'Find content opportunities',
    message: 'Explore topics, questions and content opportunities that competitors may be overlooking.'
  },

  pain: {
    title: 'Customer Pain Points',
    description: 'Understand the problems your audience wants solved.',
    heading: 'Understand your customers',
    message: 'Discover customer questions, frustrations, needs and common problems.'
  },

  growth: {
    title: 'Growth Assistant',
    description: 'Plan your organic marketing activities.',
    heading: 'Grow your audience',
    message: 'Generate practical content ideas, marketing strategies and organic growth plans.'
  },

  settings: {
    title: 'Settings',
    description: 'Manage your Trensida preferences.',
    heading: 'Workspace settings',
    message: 'Your workspace preferences and application settings will be managed here.'
  }
};


// Select important HTML elements
const dashboardContent = document.querySelector('.dashboard-content');

const mainContent = document.querySelector('.main-content');

const breadcrumb = document.querySelector('.breadcrumb');

const sidebarLinks = document.querySelectorAll('.sidebar .nav-link');


// Function to open a workspace
function openPage(pageName) {

  // Find the selected page
  const page = pages[pageName];

  // Stop if the page does not exist
  if (!page) {
    return;
  }

  // Update active navigation item
  sidebarLinks.forEach((link) => {

    link.classList.remove('active');

    if (link.dataset.page === pageName) {
      link.classList.add('active');
    }

  });


  // Update the breadcrumb
  breadcrumb.textContent = `Workspace / ${page.title}`;


  // Show the original dashboard for Overview
  if (pageName === 'overview') {

    dashboardContent.style.display = '';

    const oldWorkspace = document.querySelector('.workspace-page');

    if (oldWorkspace) {
      oldWorkspace.remove();
    }

    return;
  }


  // Hide the dashboard when another page is selected
  dashboardContent.style.display = 'none';


  // Create the workspace content
  const workspace = document.createElement('section');

  workspace.className = 'workspace-page';

  workspace.innerHTML = `
    <div class="workspace-heading">

      <span class="welcome-label">
        TRENSIDA WORKSPACE
      </span>

      <h1>${page.heading}</h1>

      <p>${page.description}</p>

    </div>

    <div class="workspace-card">

      <div class="workspace-card-icon">✦</div>

      <h2>${page.title}</h2>

      <p>${page.message}</p>

      <div class="workspace-notice">
        <span>✧</span>
        This workspace is being prepared. Its features will be
        developed in the next stages of Trensida.
      </div>

      <button class="back-button" id="back-to-overview">
        ← Back to Overview
      </button>

    </div>
  `;


  // Add the workspace to the main content
  const oldWorkspace = document.querySelector('.workspace-page');

  if (oldWorkspace) {
    oldWorkspace.remove();
  }

  mainContent.appendChild(workspace);


  // Handle the back button
  const backButton = document.querySelector('#back-to-overview');

  backButton.addEventListener('click', () => {
    openPage('overview');
  });

}


// Handle clicks on navigation and tool links
document.addEventListener('click', (event) => {

  const link = event.target.closest('[data-page]');

  if (!link) {
    return;
  }

  event.preventDefault();

  const pageName = link.dataset.page;

  openPage(pageName);

});

