<template>
  <div class="about-page">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="container">
        <div class="hero-content">
          <div class="hero-text">
            <h1 class="hero-title">About TechFlow</h1>
            <p class="hero-subtitle">
              Innovating the future of technology through AI-powered project management solutions
            </p>
            <p class="hero-description">
              We're on a mission to transform how teams collaborate, predict project outcomes, 
              and deliver exceptional results. With our intelligent platform, we've helped over 
              2,847 teams worldwide achieve a 94% project success rate.
            </p>
          </div>
          <div class="hero-stats">
            <div class="stat-card">
              <div class="stat-number">94%</div>
              <div class="stat-label">Success Rate</div>
            </div>
            <div class="stat-card">
              <div class="stat-number">2,847</div>
              <div class="stat-label">Active Teams</div>
            </div>
            <div class="stat-card">
              <div class="stat-number">$2.1M</div>
              <div class="stat-label">Projects Saved</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Mission Section -->
    <section class="mission-section">
      <div class="container">
        <div class="section-header">
          <h2>Our Mission</h2>
          <p>Empowering teams to achieve extraordinary results through intelligent technology</p>
        </div>
        <div class="mission-grid">
          <div class="mission-card">
            <div class="mission-icon">🚀</div>
            <h3>Innovation First</h3>
            <p>We leverage cutting-edge AI and machine learning to predict project risks, optimize team performance, and deliver insights that matter.</p>
          </div>
          <div class="mission-card">
            <div class="mission-icon">🤝</div>
            <h3>Team Empowerment</h3>
            <p>Our platform doesn't replace human creativity—it amplifies it. We help teams focus on what they do best while handling the complexity.</p>
          </div>
          <div class="mission-card">
            <div class="mission-icon">📊</div>
            <h3>Data-Driven Decisions</h3>
            <p>Every recommendation, every insight, every prediction is backed by real data and proven algorithms that learn from thousands of successful projects.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Story Section -->
    <section class="story-section">
      <div class="container">
        <div class="story-content">
          <div class="story-text">
            <h2>Our Story</h2>
            <p>
              TechFlow was born from a simple observation: while technology has revolutionized 
              how we work, project management remained frustratingly manual and unpredictable. 
              Our founders, having witnessed countless projects fail due to poor visibility and 
              reactive management, set out to build something different.
            </p>
            <p>
              Founded in 2022, we started with a vision of AI-powered project intelligence. 
              What began as a small team of engineers and data scientists has grown into a 
              platform trusted by teams worldwide. Today, we're proud to help organizations 
              of all sizes turn their boldest ideas into successful realities.
            </p>
            <div class="story-highlights">
              <div class="highlight">
                <strong>2022</strong> Company founded
              </div>
              <div class="highlight">
                <strong>2023</strong> First 1,000 teams onboarded
              </div>
              <div class="highlight">
                <strong>2024</strong> AI predictions achieve 94% accuracy
              </div>
              <div class="highlight">
                <strong>2025</strong> Trusted by 2,847+ teams globally
              </div>
            </div>
          </div>
          <div class="story-visual">
            <div class="dashboard-preview">
              <div class="dashboard-header">
                <div class="dashboard-title">TechFlow Evolution</div>
                <div class="dashboard-controls">
                  <span class="control red"></span>
                  <span class="control yellow"></span>
                  <span class="control green"></span>
                </div>
              </div>
              <div class="dashboard-content">
                <div class="growth-chart">
                  <div class="chart-bar" style="height: 20%"></div>
                  <div class="chart-bar" style="height: 45%"></div>
                  <div class="chart-bar" style="height: 70%"></div>
                  <div class="chart-bar" style="height: 100%"></div>
                </div>
                <div class="chart-labels">
                  <span>2022</span>
                  <span>2023</span>
                  <span>2024</span>
                  <span>2025</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="team-section">
      <div class="container">
        <div class="section-header">
          <h2>Meet Our Team</h2>
          <p>The brilliant minds behind TechFlow's innovation</p>
        </div>

        <div class="team-grid">
          <div class="team-member" v-for="member in teamMembers" :key="member.id">
            <div class="member-avatar">
               <img v-if="member.avatar" :src="require(`@/assets/team/${member.avatar}`)" alt="Avatar of {{ member.name }}"/>
            </div>
            <div class="member-info">
              <h3>{{ member.name }}</h3>
              <p class="member-role">{{ member.role }}</p>
              <p class="member-description">{{ member.description }}</p>
              <div class="member-social">
                <a href="#" class="social-link">LinkedIn</a>
                <a href="#" class="social-link">Twitter</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="values-section">
      <div class="container">
        <div class="section-header">
          <h2>Our Values</h2>
          <p>The principles that guide everything we do</p>
        </div>

      <Vue3Marquee class="team-marquee" :pause-on-hover="true">
        <div class="values-grid">
          <div class="value-card" v-for="value in values" :key="value.id">
            <div class="value-icon">{{ value.icon }}</div>
            <h3>{{ value.title }}</h3>
            <p>{{ value.description }}</p>
          </div>
        </div>
      </Vue3Marquee>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-content">
          <h2>Ready to Transform Your Projects?</h2>
          <p>Join thousands of teams who trust TechFlow to deliver exceptional results</p>
          <div class="cta-buttons">
            <router-link to="/contact" class="btn btn-primary">Get Started</router-link>
            <router-link to="/features" class="btn btn-secondary">Learn More</router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { Vue3Marquee } from 'vue3-marquee'

export default {
  name: 'About',
  components: {
    Vue3Marquee
  },
 
  setup() {
    const teamMembers = ref([
      {
        id: 1,
        name: 'Sarah Chen',
        role: 'CEO & Co-Founder',
        avatar: 'avatar.jpeg',
        description: 'Former VP of Engineering at Microsoft. 15+ years building enterprise software solutions.'
      },
      {
        id: 2,
        name: 'Marcus Rodriguez',
        role: 'CTO & Co-Founder',
        avatar: 'avatar.jpeg',
        description: 'AI/ML expert with PhD from Stanford. Previously led data science teams at Google and Meta.'
      },
      {
        id: 3,
        name: 'Emily Johnson',
        role: 'Head of Product',
        avatar: 'avatar.jpeg',
        description: 'Former Slack product lead with a passion for user experience and product innovation.'
      },
      {
        id: 4,
        name: 'David Kim',
        role: 'Head of Engineering',
        avatar: 'avatar.jpeg',
        description: 'Full-stack architect who has built scalable platforms serving millions of users.'
      }
    ])

    const values = ref([
      {
        id: 1,
        icon: '🎯',
        title: 'Customer Obsession',
        description: 'Every decision we make is guided by what creates the most value for our customers and their success.'
      },
      {
        id: 2,
        icon: '🔬',
        title: 'Innovation',
        description: 'We constantly push the boundaries of what\'s possible, embracing new technologies and methodologies.'
      },
      {
        id: 3,
        icon: '🤝',
        title: 'Collaboration',
        description: 'Great products are built by great teams. We foster open communication and mutual respect.'
      },
      {
        id: 4,
        icon: '📈',
        title: 'Excellence',
        description: 'We set high standards for ourselves and our products, always striving for exceptional quality.'
      },
      {
        id: 5,
        icon: '🌍',
        title: 'Impact',
        description: 'We measure success by the positive impact we have on teams, projects, and organizations worldwide.'
      },
      {
        id: 6,
        icon: '🚀',
        title: 'Growth',
        description: 'We believe in continuous learning and improvement, both for our product and our people.'
      }
    ])

    onMounted(() => {
      // Add entrance animations
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in')
          }
        })
      })

      document.querySelectorAll('.mission-card, .team-member, .value-card').forEach(el => {
        observer.observe(el)
      })
    })

    return {
      teamMembers,
      values
    }
  }
}
</script>

<style scoped>

/* Hero Section */
.hero-section {
  background: linear-gradient(135deg, var(--primary-500) 0%, var(--gray-500) 100%);
  color: white;
  padding: 6rem 0;
  position: relative;
  overflow: hidden;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="20" cy="20" r="2" fill="rgba(255,255,255,0.1)"/><circle cx="80" cy="40" r="1" fill="rgba(255,255,255,0.1)"/><circle cx="40" cy="80" r="1.5" fill="rgba(255,255,255,0.1)"/></svg>');
  opacity: 0.5;
}

.hero-content {
  position: relative;
  z-index: 2;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  line-height: 1.2;
}

.hero-subtitle {
  font-size: 1.5rem;
  margin-bottom: 2rem;
  opacity: 0.9;
}

.hero-description {
  font-size: 1.1rem;
  line-height: 1.7;
  max-width: 600px;
  margin-bottom: 3rem;
  opacity: 0.8;
}

.hero-stats {
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
}

.stat-card {
  background: var(--glass-100);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  padding: 2rem;
  text-align: center;
  border: 1px solid var(--glass-200);
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.stat-label {
  font-size: 0.9rem;
  opacity: 0.8;
}

/* Mission Section */
.mission-section {
  padding: 6rem 0;
  background: var(--gray-50);
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
}

.section-header h2 {
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--gray-800);
  margin-bottom: 1rem;
}

.section-header p {
  font-size: 1.2rem;
  color: var(--gray-500);
  max-width: 600px;
  margin: 0 auto;
}

.mission-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.mission-card {
  background: var(--primary-50);
  border-radius: 20px;
  padding: 2.5rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  opacity: 0;
  transform: translateY(30px);
}

.mission-card.animate-in {
  opacity: 1;
  transform: translateY(0);
}

.mission-card:hover {
  transform: translateY(-10px);
  box-shadow: var(--shadow-lg);
}

.mission-icon {
  font-size: 3rem;
  margin-bottom: 1.5rem;
}

.mission-card h3 {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--gray-800);
  margin-bottom: 1rem;
}

.mission-card p {
  color: var(--gray-500);
  line-height: 1.6;
}

/* Story Section */
.story-section {
  padding: 6rem 0;
  background: white;
}

.story-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.story-text h2 {
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--gray-800);
  margin-bottom: 2rem;
}

.story-text p {
  color: var(--gray-500);
  line-height: 1.7;
  margin-bottom: 1.5rem;
}

.story-highlights {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-top: 2rem;
}

.highlight {
  background: var(--gray-50);
  padding: 1rem;
  border-radius: 10px;
  font-size: 0.9rem;
}

.highlight strong {
  color: var(--primary-500);
  display: block;
  font-size: 1.1rem;
  margin-bottom: 0.25rem;
}

.dashboard-preview {
  background: white;
  border-radius: 15px;
  box-shadow: var(--shadow-xl);
  overflow: hidden;
}

.dashboard-header {
  background: var(--gray-100);
  padding: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--gray-200);
}

.dashboard-title {
  font-weight: 600;
  color: var(--gray-800);
}

.dashboard-controls {
  display: flex;
  gap: 0.5rem;
}

.control {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.control.red { background: var(--error-500); }
.control.yellow { background: var(--warning-500); }
.control.green { background: var(--success-500); }

.dashboard-content {
  padding: 2rem;
}

.growth-chart {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 1rem;
  height: 150px;
  margin-bottom: 1rem;
}

.chart-bar {
  background: linear-gradient(to top, var(--primary-600), var(--primary-500));
  width: 40px;
  border-radius: 4px 4px 0 0;
  transition: height 0.3s ease;
}

.chart-labels {
  display: flex;
  justify-content: space-between;
  font-size: 0.8rem;
  color: var(--gray-500);
}

/* Team Section */
.team-section {
  padding: 6rem 0;
  background: var(--primary-10);
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}

.team-member {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  text-align: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  transform: translateY(30px);
}

.team-member.animate-in {
  opacity: 1;
  transform: translateY(0);
}

.team-member:hover {
  transform: translateY(-5px);
}

.member-avatar {
  margin-bottom: 1.5rem;
}

.member-avatar img {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0 auto;
}

.member-info h3 {
  font-size: 1.3rem;
  font-weight: 600;
  color: #1a202c;
  margin-bottom: 0.5rem;
}

.member-role {
  color: #1a73e8;
  font-weight: 500;
  margin-bottom: 1rem;
}

.member-description {
  color: #64748b;
  line-height: 1.5;
  margin-bottom: 1.5rem;
}

.member-social {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.social-link {
  color: #64748b;
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.3s ease;
}

.social-link:hover {
  color: #1a73e8;
}

/* Values Section */
.values-section {
  padding: 6rem 0;
  background: white;
}
.team-marquee {
  overflow: hidden;
  width: 100%;
  padding: var(--space-6) 0;
}
.values-grid {
  display: flex;
  gap: var(--space-6);
  align-items: center;
  padding: var(--space-6) var(--space-6);
}
.value-card {
  background-color: var(--gray-100);
  text-align: center;
  padding: 1rem;
  border-radius: 15px;
  min-height: 300px;
  width: 230px;
  box-shadow: var(--shadow-lg);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform 0.3s ease;
  transform: translateY(30px);
}
.value-card.animate-in {
  transform: translateY(0);
}
.value-card:hover {
  transform: translateY(-5px);
  background: var(--primary-10);
}
.value-icon {
  font-size: 2rem;
  margin-bottom: .5rem;
}
.value-card h3 {
  font-size: 1rem;
  font-weight: 600;
  color: var(--gray-800);
  margin-bottom: .5rem;
}
.value-card p {
  color: #64748b;
  line-height: 1.6;
}

/* CTA Section */
.cta-section {
  padding: 6rem 0;
  background: linear-gradient(135deg, var(--primary-500) 0%, var(--gray-500) 100%);
  color: white;
  text-align: center;
}

.cta-content h2 {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
}

.cta-content p {
  font-size: 1.2rem;
  margin-bottom: 3rem;
  opacity: 0.9;
}
.cta-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}
.btn {
  padding: 1rem 2rem;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  display: inline-block;
}

.btn-primary {
  background: white;
  color: #1a73e8;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(255, 255, 255, 0.3);
}

.btn-secondary {
  background: transparent;
  color: white;
  border: 2px solid white;
}

.btn-secondary:hover {
  background: white;
  color: #1a73e8;
}

/* Responsive Design */
@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-stats {
    justify-content: center;
  }
  
  .story-content {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .story-highlights {
    grid-template-columns: 1fr;
  }
  
  .section-header h2 {
    font-size: 2rem;
  }
  
  .cta-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .btn {
    width: 200px;
  }
}
</style>