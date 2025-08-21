<template>
  <div class="contact-page">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">Get in Touch</h1>
          <p class="hero-subtitle">
            Ready to transform your project management? Let's start the conversation.
          </p>
          <p class="hero-description">
            Our team is here to help you discover how TechFlow can revolutionize 
            your team's productivity and project success rates.
          </p>
        </div>
      </div>
    </section>

    <!-- Contact Methods Section -->
    <section class="contact-methods-section">
      <div class="container">
        <div class="contact-grid">
          <div class="contact-method">
            <div class="method-icon">📧</div>
            <h3>Email Us</h3>
            <p>Get in touch via email for detailed inquiries</p>
            <a href="mailto:info@techflow.com" class="contact-link">info@techflow.com</a>
            <a href="mailto:sales@techflow.com" class="contact-link">sales@techflow.com</a>
          </div>
          
          <div class="contact-method">
            <div class="method-icon">📞</div>
            <h3>Call Us</h3>
            <p>Speak directly with our team</p>
            <a href="tel:+12345678900" class="contact-link">+1 (234) 567-8900</a>
            <p class="availability">Mon-Fri, 9AM-6PM EST</p>
          </div>
          
          <div class="contact-method">
            <div class="method-icon">💬</div>
            <h3>Live Chat</h3>
            <p>Get instant support and answers</p>
            <button @click="startChat" class="chat-button">Start Chat</button>
            <p class="availability">Available 24/7</p>
          </div>
          
          <div class="contact-method">
            <div class="method-icon">📅</div>
            <h3>Schedule Demo</h3>
            <p>Book a personalized product demonstration</p>
            <button @click="scheduleDemo" class="demo-button">Book Demo</button>
            <p class="availability">30-minute sessions</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Form Section -->
    <section class="contact-form-section">
      <div class="container">
        <div class="form-container">
          <div class="form-header">
            <h2>Send us a Message</h2>
            <p>Fill out the form below and we'll get back to you within 24 hours</p>
          </div>
          
          <form @submit.prevent="submitForm" class="contact-form">
            <div class="form-row">
              <div class="form-group">
                <label for="firstName">First Name <span>*</span></label>
                <input 
                  type="text" 
                  id="firstName" 
                  v-model="form.firstName" 
                  required
                  :class="{ 'error': errors.firstName }"
                >
                <span v-if="errors.firstName" class="error-message">{{ errors.firstName }}</span>
              </div>
              
              <div class="form-group">
                <label for="lastName">Last Name <span>*</span></label>
                <input 
                  type="text" 
                  id="lastName" 
                  v-model="form.lastName" 
                  required
                  :class="{ 'error': errors.lastName }"
                >
                <span v-if="errors.lastName" class="error-message">{{ errors.lastName }}</span>
              </div>
            </div>
            
            <div class="form-row">
              <div class="form-group">
                <label for="email">Email Address <span>*</span></label>
                <input 
                  type="email" 
                  id="email" 
                  v-model="form.email" 
                  required
                  :class="{ 'error': errors.email }"
                >
                <span v-if="errors.email" class="error-message">{{ errors.email }}</span>
              </div>
              
              <div class="form-group">
                <label for="phone">Phone Number</label>
                <input 
                  type="tel" 
                  id="phone" 
                  v-model="form.phone"
                  placeholder="+1 (555) 123-4567"
                >
              </div>
            </div>
            
            <div class="form-group">
              <label for="company">Company Name</label>
              <input 
                type="text" 
                id="company" 
                v-model="form.company"
                placeholder="Your company name"
              >
            </div>
            
            <div class="form-row">
              <div class="form-group">
                <label for="teamSize">Team Size</label>
                <select id="teamSize" v-model="form.teamSize">
                  <option value="">Select team size</option>
                  <option value="1-10">1-10 people</option>
                  <option value="11-50">11-50 people</option>
                  <option value="51-200">51-200 people</option>
                  <option value="201-1000">201-1000 people</option>
                  <option value="1000+">1000+ people</option>
                </select>
              </div>
              
              <div class="form-group">
                <label for="inquiryType">Inquiry Type</label>
                <select id="inquiryType" v-model="form.inquiryType">
                  <option value="">Select inquiry type</option>
                  <option value="sales">Sales Inquiry</option>
                  <option value="demo">Product Demo</option>
                  <option value="support">Technical Support</option>
                  <option value="partnership">Partnership</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            
            <div class="form-group">
              <label for="message">Message <span>*</span></label>
              <textarea 
                id="message" 
                v-model="form.message" 
                rows="5" 
                required
                placeholder="Tell us about your project management challenges and how we can help..."
                :class="{ 'error': errors.message }"
              ></textarea>
              <span v-if="errors.message" class="error-message">{{ errors.message }}</span>
            </div>
            
            <div class="form-group checkbox-group">
              <label class="checkbox-label">
                <input type="checkbox" v-model="form.newsletter">
                <span class="checkmark"></span>
                Subscribe to our newsletter for product updates and industry insights
              </label>
            </div>
            
            <button type="submit" class="submit-button" :disabled="isSubmitting">
              <span v-if="!isSubmitting">Send Message</span>
              <span v-else>Sending...</span>
            </button>
          </form>
        </div>
      </div>
    </section>

    <!-- Office Locations Section -->
    <section class="offices-section">
      <div class="container">
        <div class="section-header">
          <h2>Our Offices</h2>
          <p>Visit us at one of our global locations</p>
        </div>
        
        <div class="offices-grid">
          <div class="office-card" v-for="office in offices" :key="office.id">
            <div class="office-header">
              <h3>{{ office.city }}</h3>
              <span class="office-tag">{{ office.type }}</span>
            </div>
            <div class="office-address">
              <p>{{ office.address }}</p>
              <p>{{ office.cityState }}</p>
              <p>{{ office.country }}</p>
            </div>
            <div class="office-contact">
              <p><strong>Phone:</strong> {{ office.phone }}</p>
              <p><strong>Email:</strong> {{ office.email }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="faq-section">
      <div class="container">
        <div class="section-header">
          <h2>Frequently Asked Questions</h2>
          <p>Quick answers to common questions</p>
        </div>
        
        <div class="faq-list">
          <div 
            class="faq-item" 
            v-for="(faq, index) in faqs" 
            :key="index"
            :class="{ 'active': activeFaq === index }"
          >
            <div class="faq-question" @click="toggleFaq(index)">
              <h3>{{ faq.question }}</h3>
              <span class="faq-toggle">{{ activeFaq === index ? '−' : '+' }}</span>
            </div>
            <div class="faq-answer" v-show="activeFaq === index">
              <p>{{ faq.answer }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Success Modal -->
    <div v-if="showSuccessModal" class="modal-overlay" @click="closeModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h3>Message Sent Successfully!</h3>
          <button @click="closeModal" class="modal-close">×</button>
        </div>
        <div class="modal-body">
          <p>Thank you for contacting TechFlow. We've received your message and will get back to you within 24 hours.</p>
          <p>In the meantime, feel free to explore our <router-link to="/features">features</router-link> or check out our <router-link to="/about">company story</router-link>.</p>
        </div>
        <div class="modal-footer">
          <button @click="closeModal" class="btn btn-primary">Close</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, reactive, onMounted } from 'vue'

export default {
  name: 'Contact',
  setup() {
    const form = reactive({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      company: '',
      teamSize: '',
      inquiryType: '',
      message: '',
      newsletter: false
    })

    const errors = reactive({})
    const isSubmitting = ref(false)
    const showSuccessModal = ref(false)
    const activeFaq = ref(null)

    const offices = ref([
      {
        id: 1,
        city: 'San Francisco',
        type: 'Headquarters',
        address: '123 Innovation Drive, Suite 400',
        cityState: 'San Francisco, CA 94105',
        country: 'United States',
        phone: '+1 (415) 555-0123',
        email: 'sf@techflow.com'
      },
      {
        id: 2,
        city: 'New York',
        type: 'Sales Office',
        address: '456 Business Plaza, Floor 15',
        cityState: 'New York, NY 10001',
        country: 'United States',
        phone: '+1 (212) 555-0456',
        email: 'ny@techflow.com'
      },
      {
        id: 3,
        city: 'London',
        type: 'European Office',
        address: '789 Tech Square, Level 8',
        cityState: 'London EC2A 4DP',
        country: 'United Kingdom',
        phone: '+44 20 7555 0789',
        email: 'london@techflow.com'
      }
    ])

    const faqs = ref([
      {
        question: 'How quickly can we get started with TechFlow?',
        answer: 'Most teams can be up and running within 24-48 hours. Our onboarding process includes data migration assistance, team training, and custom workflow setup.'
      },
      {
        question: 'Do you offer a free trial?',
        answer: 'Yes! We offer a 14-day free trial with full access to all features. No credit card required to get started.'
      },
      {
        question: 'Can TechFlow integrate with our existing tools?',
        answer: 'Absolutely. TechFlow integrates with over 500+ popular tools including Slack, Microsoft Teams, Jira, GitHub, and many more through our API ecosystem.'
      },
      {
        question: 'What kind of support do you provide?',
        answer: 'We offer 24/7 live chat support, email support, phone support for enterprise customers, and a comprehensive knowledge base with tutorials and best practices.'
      },
      {
        question: 'Is my data secure with TechFlow?',
        answer: 'Security is our top priority. We use enterprise-grade encryption, SOC 2 compliance, GDPR compliance, and regular security audits to protect your data.'
      },
      {
        question: 'Can I customize TechFlow for my team\'s workflow?',
        answer: 'Yes! TechFlow is highly customizable. You can create custom workflows, fields, dashboards, and automation rules to match your team\'s specific needs.'
      }
    ])

    const validateForm = () => {
      const newErrors = {}

      if (!form.firstName.trim()) {
        newErrors.firstName = 'First name is required'
      }

      if (!form.lastName.trim()) {
        newErrors.lastName = 'Last name is required'
      }

      if (!form.email.trim()) {
        newErrors.email = 'Email is required'
      } else if (!/\S+@\S+\.\S+/.test(form.email)) {
        newErrors.email = 'Please enter a valid email address'
      }

      if (!form.message.trim()) {
        newErrors.message = 'Message is required'
      } else if (form.message.trim().length < 10) {
        newErrors.message = 'Message must be at least 10 characters long'
      }

      Object.keys(errors).forEach(key => delete errors[key])
      Object.assign(errors, newErrors)

      return Object.keys(newErrors).length === 0
    }

    const submitForm = async () => {
      if (!validateForm()) {
        return
      }

      isSubmitting.value = true

      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000))
        
        // Reset form
        Object.keys(form).forEach(key => {
          if (typeof form[key] === 'boolean') {
            form[key] = false
          } else {
            form[key] = ''
          }
        })

        showSuccessModal.value = true
      } catch (error) {
        console.error('Error submitting form:', error)
        alert('There was an error sending your message. Please try again.')
      } finally {
        isSubmitting.value = false
      }
    }

    const closeModal = () => {
      showSuccessModal.value = false
    }

    const startChat = () => {
      alert('Live chat feature will be integrated with your preferred chat solution (Intercom, Zendesk, etc.)')
    }

    const scheduleDemo = () => {
      alert('Demo scheduling will be integrated with Calendly or similar booking system')
    }

    const toggleFaq = (index) => {
      activeFaq.value = activeFaq.value === index ? null : index
    }

    onMounted(() => {
      // Add entrance animations
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in')
          }
        })
      })

      document.querySelectorAll('.contact-method, .office-card, .faq-item').forEach(el => {
        observer.observe(el)
      })
    })

    return {
      form,
      errors,
      isSubmitting,
      showSuccessModal,
      activeFaq,
      offices,
      faqs,
      submitForm,
      closeModal,
      startChat,
      scheduleDemo,
      toggleFaq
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
  opacity: 0.8;
}
/* Contact Methods Section */
.contact-methods-section {
  padding: 6rem 0;
  background: var(--primary-10);
}
.contact-grid {
  display: flex;
  justify-content: space-between;
}
.contact-method {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  height: auto;
  width: 20vw;
  position: relative;
  text-align: center;
  box-shadow: var(--shadow-lg);
  transition: transform 0.3s ease;
  opacity: 0;
  transform: translateY(30px);
}
.contact-method.animate-in {
  opacity: 1;
  transform: translateY(0);
}
.contact-method:hover {
  transform: translateY(-10px);
}
.method-icon {
  font-size: 2rem;
  margin-bottom: 1rem;
}
.contact-method h3 {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--gray-800);
  margin-bottom: .5rem;
}
.contact-method p {
  color: var(--gray-500);
  margin-bottom: 1rem;
}
.contact-link {
  display: block;
  color: var(--primary-500);
  text-decoration: none;
  font-weight: 500;
  margin-bottom: 0.5rem;
  transition: color 0.3s ease;
}
.contact-link:hover {
  color: var(--primary-700);
}
.availability {
  font-size: 0.9rem;
  color: var(--gray-400);
  font-style: italic;
}
.chat-button,
.demo-button {
  background: linear-gradient(135deg, var(--primary-500), var(--primary-700));
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 50px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.3s ease;
  margin-bottom: 1rem;
}
.chat-button:hover,
.demo-button:hover {
  transform: translateY(-2px);
}
@media  screen and (max-width: 1089px) {
  .contact-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
  }
    .contact-method {
        width: 100%;
        margin-bottom: 2rem;
        height: auto;
    }
}

/* Contact Form Section */
.contact-form-section {
  padding: 6rem 0;
  background: white;
}
.form-container {
  max-width: 800px;
  margin: 0 auto;
}
.form-header {
  text-align: center;
  margin-bottom: 3rem;
}
.form-header h2 {
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--gray-800);
  margin-bottom: 1rem;
}
.form-header p {
  font-size: 1.1rem;
  color: var(--gray-600);
}
.contact-form {
  background: var(--primary-10);
  border-radius: 20px;
  padding: 3rem;
  box-shadow: var(--shadow-xl);
}
.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}
.form-group {
  margin-bottom: 1.5rem;
}
.form-group label {
  display: block;
  font-weight: 600;
  color: var(--gray-800);
  margin-bottom: 0.5rem;
}
.form-group label span {
  color: var(--error-500);
}
.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid var(--gray-300);
  border-radius: 10px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
  background: white;
}
.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--primary-600);
}
.form-group input.error,
.form-group textarea.error {
  border-color: var(--error-500);
}
.error-message {
  color: var(--error-500);
  font-size: 0.9rem;
  margin-top: 0.25rem;
  display: block;
}
.checkbox-group {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
}
.checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  cursor: pointer;
  font-size: 0.9rem;
  color: var(--gray-500);
  line-height: 1.5;
}
.checkbox-label input[type="checkbox"] {
  width: auto;
  margin: 0;
}
.submit-button {
  background: linear-gradient(135deg, var(--primary-500), var(--primary-700));
  color: white;
  border: none;
  padding: 1rem 3rem;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.3s ease;
  width: 100%;
}
.submit-button:hover:not(:disabled) {
  transform: translateY(-2px);
}
.submit-button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

/* Offices Section */
.offices-section {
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
  color: var(--gray-700);
}
.offices-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}
.office-card {
  background: white;
  border-radius: 20px;
  padding: 2.5rem;
  box-shadow: var(--shadow-lg);
  transition: transform 0.3s ease;
  opacity: 0;
  transform: translateY(30px);
}
.office-card.animate-in {
  opacity: 1;
  transform: translateY(0);
}
.office-card:hover {
  transform: translateY(-5px);
}
.office-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}
.office-header h3 {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--gray-800);
}
.office-tag {
  background: var(--primary-50);
  color: var(--primary-600);
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
}
.office-address {
  margin-bottom: 1.5rem;
  color: var(--gray-500);
  line-height: 1.6;
}
.office-contact p {
  color: var(--gray-500);
  margin-bottom: 0.5rem;
}
.office-contact strong {
  color: var(--gray-800);
}

/* FAQ Section */
.faq-section {
  padding: 6rem 0;
  background: white;
}

.faq-list {
  max-width: 800px;
  margin: 0 auto;
}
.faq-item {
  border: 2px solid var(--primary-50);
  border-radius: 15px;
  margin-bottom: 1rem;
  gap: 1rem;
  overflow: hidden;
  transition: all 0.3s ease;
  transform: translateY(20px);
}
.faq-item.animate-in {
  transform: translateY(0);
}
.faq-item.active {
  border-color: var(--primary-600);
}
.faq-question {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--radius-3xl);
  cursor: pointer;
  background: #f8fafc;
  transition: background-color 0.3s ease;
}
.faq-question:hover {
  background: var(--gray-100);
}
.faq-question h3 {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--gray-800);
  margin: 0;
}
.faq-toggle {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--primary-600);
}
.faq-answer {
  padding: 0 var(--radius-3xl) var(--radius-3xl);
  background: white;
}
.faq-answer p {
  color: var(--gray-500);
  line-height: 1.6;
  margin: 0;
}

/* Modal */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.modal-content {
  background: white;
  border-radius: 20px;
  max-width: 500px;
  width: 90%;
  box-shadow: var(--shadow-xl);
}
.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2rem 2rem 1rem;
}
.modal-header h3 {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--gray-800);
  margin: 0;
}
.modal-close {
  background: none;
  border: none;
  font-size: 2rem;
  color: var(--gray-500);
  cursor: pointer;
}
.modal-body {
  padding: 0 2rem 1rem;
  color: var(--gray-600);
  line-height: 1.6;
}
.modal-body a {
  color: var(--primary-600);
  text-decoration: none;
}
.modal-footer {
  padding: 1rem 2rem 2rem;
  text-align: right;
}
.btn {
  background: linear-gradient(135deg, var(--primary-500), var(--primary-700));
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 50px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.3s ease;
}
.btn:hover {
  transform: translateY(-2px);
}

/* Responsive Design */
@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }
  .form-row {
    grid-template-columns: 1fr;
  }
  .contact-form {
    padding: 2rem;
  }
  .section-header h2 {
    font-size: 2rem;
  }
  .office-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }
}
</style>