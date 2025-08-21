<template>
  <div class="price-page">
    <section class="price-section">
        <div class="container">
            <div class="pricing-header">
                <h1 class="pricing-title">AI-Powered Pricing</h1>
                <p class="pricing-subtitle">
                    Transform your project management with intelligent automation. 
                    Join 2,847+ teams achieving unprecedented success rates with TechFlow's AI platform.
                </p>
                
                <div class="stats-grid">
                    <div class="stat-item">
                        <div class="stat-number">94%</div>
                        <div class="stat-label">Success Rate</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">2,847</div>
                        <div class="stat-label">Active Teams</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">$2.1M</div>
                        <div class="stat-label">Projects Saved</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">85</div>
                        <div class="stat-label">Avg Health Score</div>
                    </div>
                </div>
                
                <div class="billing-toggle">
                    <span class="toggle-label" :class="{ active: !isYearly }">Monthly</span>
                    <div class="toggle-switch" :class="{ active: isYearly }" @click="toggleBilling">
                        <div class="toggle-slider"></div>
                    </div>
                    <span class="toggle-label" :class="{ active: isYearly }">
                        Yearly
                        <span class="discount-badge" v-if="!isYearly">Save 25%</span>
                    </span>
                </div>
            </div>

            <div class="pricing-grid">
                <div 
                    v-for="plan in plans" 
                    :key="plan.id"
                    class="pricing-card"
                    :class="{ featured: plan.featured }"
                >
                    <div v-if="plan.popular" class="popular-badge">Most Popular</div>
                    
                    <div class="plan-name">{{ plan.name }}</div>
                    <div class="plan-description">{{ plan.description }}</div>
                    
                    <div class="price-container">
                        <div class="price-transition">
                            <span v-if="shouldShowOriginalPrice(plan)" class="original-price">
                                ${{ plan.monthlyPrice }}
                            </span>
                            <span class="price">
                                ${{ getCurrentPrice(plan) }}
                            </span>
                            <span class="price-period">
                                /{{ isYearly ? 'year' : 'month' }}
                            </span>
                            <div v-if="shouldShowSavings(plan)" class="savings-badge">
                                Save ${{ getSavings(plan) }}/year
                            </div>
                        </div>
                    </div>

                    <ul class="features-list">
                        <li v-for="feature in plan.features" :key="feature" class="feature-item">
                            <div class="feature-check">✓</div>
                            <span class="feature-text">{{ feature }}</span>
                        </li>
                    </ul>

                    <button 
                        class="cta-button"
                        :class="getButtonClass(plan)"
                        @click="selectPlan(plan)"
                        :disabled="isLoading"
                    >
                        {{ isLoading && selectedPlan === plan.id ? 'Processing...' : plan.buttonText }}
                    </button>
                </div>
            </div>

            <div class="pricing-footer">
                <p class="footer-text">All plans include 14-day free trial • No credit card required</p>
                <div class="money-back-guarantee">
                    🔒 30-day money-back guarantee
                </div>
            </div>
        </div>
    </section>
  </div>
</template>

<script>
import { ref, computed } from 'vue';
export default {
  name: 'PricingPage',

  setup() {
    const isYearly = ref(false);
    const isLoading = ref(false);
    const selectedPlan = ref(null);

    const plans = ref([
      {
        id: 'starter',
        name: 'Starter',
        description: 'Perfect for small teams exploring AI-powered project management',
        monthlyPrice: 0,
        yearlyPrice: 0,
        features: [
            'Up to 3 team members',
            '5 active projects',
            'Basic AI insights & predictions',
            'Mobile app access',
            'Email support',
            'Project timeline tracking'
        ],
        buttonText: 'Start Free Forever',
        featured: false,
        popular: false
      },
      {
            id: 'professional',
            name: 'Professional',
            description: 'Advanced AI features for growing teams and complex projects',
            monthlyPrice: 39,
            yearlyPrice: 29,
            features: [
                'Up to 25 team members',
                'Unlimited projects',
                'Advanced AI risk prediction',
                'Real-time collaboration',
                'Custom integrations',
                'Advanced reporting & analytics',
                'Priority support',
                'Resource optimization AI'
            ],
            buttonText: 'Start 14-Day Free Trial',
            featured: true,
            popular: true
        },
        {
            id: 'enterprise',
            name: 'Enterprise',
            description: 'Full AI suite with custom training for large organizations',
            monthlyPrice: 99,
            yearlyPrice: 79,
            features: [
                'Unlimited team members',
                'Unlimited projects',
                'Custom AI model training',
                'Dedicated account manager',
                'SSO & advanced security',
                'API access & webhooks',
                'White-label options',
                'Custom workflow automation',
                '24/7 phone support'
            ],
            buttonText: 'Contact Sales Team',
            featured: false,
            popular: false
        }            
    ]);

    const toggleBilling = () => {
      isYearly.value = !isYearly.value;
    };

    const getCurrentPrice = (plan) => {
      return isYearly.value ? plan.yearlyPrice : plan.monthlyPrice;
    };

    const shouldShowOriginalPrice = (plan) => {
      return isYearly.value && plan.yearlyPrice !== plan.monthlyPrice && plan.monthlyPrice > 0;
    };

    const shouldShowSavings = (plan) => {
      return isYearly.value && plan.monthlyPrice > 0 && plan.yearlyPrice !== plan.monthlyPrice;
    };

    const getSavings = (plan) => {
      return (plan.monthlyPrice * 12) - plan.yearlyPrice;
    };

    const getButtonClass = (plan) => {
      if (plan.featured) return 'featured';
      if (plan.id === 'starter') return 'secondary';
      return 'primary';
    };

    const selectPlan = async (plan) => {
      isLoading.value = true;
      selectedPlan.value = plan.id;

      await new Promise(resolve => setTimeout(resolve, 1500));

      const period = isYearly.value ? 'yearly' : 'monthly';
      const price = getCurrentPrice(plan);

      if (plan.id === 'starter') {
          alert(`Welcome to TechFlow ${plan.name}! Your free account is ready.`);
      } else if (plan.id === 'enterprise') {
          alert('Redirecting to our sales team for a custom Enterprise demo...');
      } else {
          alert(`Starting your ${plan.name} trial! You'll be charged $${price}/${isYearly.value ? 'year' : 'month'} after 14 days.`);
      }

      isLoading.value = false;
      selectedPlan.value = null;

    };

    return {
      isYearly,
      isLoading,
      selectedPlan,
      plans,
      toggleBilling,
      getCurrentPrice,
      shouldShowOriginalPrice,
      shouldShowSavings,
      getSavings,
      getButtonClass,
      selectPlan
    };

  }
}
</script>

 <style scoped>
    .price-section {
        background: linear-gradient(135deg, #1e293b 0%, #334155 50%, #0f172a 100%);
        color: white;
        padding: 6rem 0;
        position: relative;
        overflow: hidden;
    }
    .pricing-header {
        text-align: center;
        margin-bottom: 4rem;
        position: relative;
    }
    .pricing-title {
        font-size: 3.5rem;
        font-weight: 800;
        background: linear-gradient(135deg, var(--secondary-50), var(--secondary-100), var(--secondary-500));
        background-clip: text;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        margin-bottom: 1rem;
        text-shadow: 0 4px 20px rgba(34, 211, 238, 0.3);
    }
    .pricing-subtitle {
        font-size: 1.3rem;
        color: var(--primary-100);
        max-width: 700px;
        margin: 0 auto 3rem;
        line-height: 1.7;
    }
    .stats-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 1rem;
        margin: 3rem 0;
        padding: 1rem;
        background: var(--glass-50);
        border-radius: 20px;
        backdrop-filter: blur(10px);
        border: 1px solid var(--glass-100);
    }
    .stat-item {
        text-align: center;
    }
    .stat-number {
        font-size: 2.5rem;
        font-weight: 800;
        color: var(--primary-500);
        margin-bottom: 0.5rem;
    }
    .stat-label {
        color: var(--gray-300);
        font-size: 0.95rem;
    }
    .billing-toggle {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 1.5rem;
        margin: 3rem 0;
        padding: 1rem;
        background: var(--glass-50);
        border-radius: var(--radius-xl);
        backdrop-filter: blur(10px);
        width: fit-content;
        margin-left: auto;
        margin-right: auto;
    }
    .toggle-label {
        color: var(--gray-200);
        font-weight: 600;
        font-size: var(--font-size-lg);
        transition: color 0.3s ease;
    }
    .toggle-label.active {
        color: var(--primary-500);
    }
    .toggle-switch {
        position: relative;
        width: 70px;
        height: 35px;
        background: var(--glass-100);
        border-radius: 20px;
        cursor: pointer;
        transition: all 0.3s ease;
        border: 2px solid var(--glass-100);
    }
    .toggle-switch.active {
        background: linear-gradient(135deg, var(--secondary-50), var(--secondary-100));
        border-color: var(--secondary-50);
    }
    .toggle-slider {
        position: absolute;
        top: 3px;
        left: 3px;
        width: 27px;
        height: 27px;
        background: white;
        border-radius: 50%;
        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
    }
    .toggle-switch.active .toggle-slider {
        transform: translateX(35px);
    }
    .discount-badge {
        background: linear-gradient(135deg, var(--warning-500), var(--secondary-200));
        color: white;
        padding: 0.4rem 1rem;
        border-radius: 20px;
        font-size: 0.85rem;
        font-weight: 600;
        margin-left: 0.5rem;
        animation: pulse 2s infinite;
    }
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }
    .pricing-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 2rem;
        margin-top: 4rem;
    }
    .pricing-card {
        background: rgba(255, 255, 255, 0.08);
        border-radius: 24px;
        padding: 3rem;
        margin: 1rem auto;
        position: relative;
        backdrop-filter: blur(20px);
        border: 1px solid var(--glass-100);
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        min-height: 300px;
    }
    .pricing-card::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(135deg, rgba(34, 211, 238, 0.1), rgba(59, 130, 246, 0.1));
        opacity: 0;
        transition: opacity 0.3s ease;
        z-index: -1;
    }
    .pricing-card:hover::before {
        opacity: 1;
    }
    .pricing-card:hover {
        transform: translateY(-15px) scale(1.02);
        box-shadow: 0 30px 60px rgba(34, 211, 238, 0.2);
        border-color: rgba(34, 211, 238, 0.3);
    }
    .pricing-card.featured {
        background: linear-gradient(135deg, rgba(34, 211, 238, 0.15), rgba(59, 130, 246, 0.15));
        border: 2px solid var(--secondary-50);
        transform: scale(1.08);
        box-shadow: 0 25px 50px rgba(34, 211, 238, 0.25);
    }
    .pricing-card.featured:hover {
        transform: scale(1.08) translateY(-15px);
    }
    .popular-badge {
        position: absolute;
        top: -15px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, var(--warning-500), var(--secondary-200));
        color: white;
        padding: 0.7rem 2rem;
        border-radius: 25px;
        font-size: var(--font-size-xs);
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 1px;
        box-shadow: 0 10px 20px rgba(245, 158, 11, 0.3);
    }
    .plan-name {
        font-size: 1.8rem;
        font-weight: 800;
        margin-bottom: 0.8rem;
        color: var(--primary-50);
    }
    .pricing-card.featured .plan-name {
        color: var(--secondary-50);
    }
    .plan-description {
        color: var(--gray-300);
        margin-bottom: 2.5rem;
        line-height: 1.6;
        font-size: 1.05rem;
    }
    .price-container {
        margin-bottom: 3rem;
        position: relative;
    }
    .price {
        font-size: 4rem;
        font-weight: 900;
        line-height: 1;
        color: var(--secondary-50);
    }

    .price-period {
        font-size: 1.1rem;
        color: var(--gray-400);
        margin-left: 0.5rem;
        font-weight: 500;
    }
    .original-price {
        position: absolute;
        top: 0;
        right: 0;
        text-decoration: line-through;
        color: var(--gray-500);
        font-size: 1.3rem;
        font-weight: 500;
    }
    .savings-badge {
        background: linear-gradient(135deg, var(--success-500), var(--success-600));
        color: white;
        padding: 0.3rem 0.8rem;
        border-radius: 12px;
        font-size: 0.8rem;
        font-weight: 600;
        margin-top: 0.5rem;
        display: inline-block;
    }
    .features-list {
        list-style: none;
        margin-bottom: 3rem;
    }
    .feature-item {
        display: flex;
        align-items: center;
        margin-bottom: 1.2rem;
        gap: 1rem;
        opacity: 0;
        animation: fadeInUp 0.6s ease forwards;
    }

    .feature-item:nth-child(1) { animation-delay: 0.1s; }
    .feature-item:nth-child(2) { animation-delay: 0.2s; }
    .feature-item:nth-child(3) { animation-delay: 0.3s; }
    .feature-item:nth-child(4) { animation-delay: 0.4s; }
    .feature-item:nth-child(5) { animation-delay: 0.5s; }
    .feature-item:nth-child(6) { animation-delay: 0.6s; }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    .feature-check {
        width: 24px;
        height: 24px;
        background: linear-gradient(135deg, var(--secondary-50), var(--secondary-100));
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        color: white;
        flex-shrink: 0;
        font-weight: bold;
    }
    .feature-text {
        color: var(--gray-200);
        font-size: 1rem;
        line-height: 1.5;
    }
    .cta-button {
        width: 100%;
        padding: 1.2rem 2rem;
        border: none;
        border-radius: 16px;
        font-size: var(--font-size-sm);
        font-weight: 700;
        cursor: pointer;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        text-transform: uppercase;
        letter-spacing: 0.5px;
        position: relative;
        overflow: hidden;
    }
    .cta-button::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
        transition: left 0.5s ease;
    }
    .cta-button:hover::before {
        left: 100%;
    }
    .cta-button.primary {
        background: linear-gradient(135deg, var(--secondary-50), var(--secondary-100));
        color: white;
        box-shadow: 0 10px 25px rgba(34, 211, 238, 0.3);
    }
    .cta-button.secondary {
        background: transparent;
        color: var(--secondary-50);
        border: 2px solid var(--secondary-50);
    }
    .cta-button.featured {
        background: linear-gradient(135deg, var(--warning-500), var(--secondary-200));
        color: white;
        box-shadow: 0 10px 25px rgba(245, 158, 11, 0.4);
    }
    .cta-button:hover {
        transform: translateY(-3px);
        box-shadow: 0 15px 35px rgba(34, 211, 238, 0.4);
    }
    .pricing-footer {
        text-align: center;
        margin-top: 4rem;
        padding: 2rem;
    }
    .footer-text {
        color: var(--gray-400);
        font-size: 1rem;
        margin-bottom: 1rem;
    }
    .money-back-guarantee {
        background: rgba(16, 185, 129, 0.1);
        color: var(--success-500);
        padding: 1rem 2rem;
        border-radius: 12px;
        font-weight: 600;
        display: inline-block;
        border: 1px solid rgba(16, 185, 129, 0.3);
    }
    .price-transition {
        transition: all 0.3s ease;
    }

    @media (max-width: 768px) {
        .billing-toggle {
            width: 100%;
        }
        .toggle-label {
            font-size: var(--font-size-sm);
        }
        .pricing-title {
            font-size: 2.5rem;
        }
        
        .pricing-card.featured {
            transform: none;
        }
        
        .pricing-card.featured:hover {
            transform: translateY(-15px);
        }

        .pricing-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
        }

        .stats-grid {
            grid-template-columns: repeat(2, 1fr);
        }
    }
</style>