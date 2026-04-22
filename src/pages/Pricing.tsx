import React, { useState } from 'react';
import { Check, Zap, Rocket, Building2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  const tiers = [
    {
      name: 'Starter',
      price: isYearly ? '0' : '0',
      description: 'Perfect for startups and small boutique agencies.',
      icon: Zap,
      features: [
        'Up to 20 interviews / month',
        'Shared collaborative editor',
        'Basic multi-language support',
        'Standard video quality',
        'Email support'
      ]
    },
    {
      name: 'Growth',
      price: isYearly ? '79' : '99',
      description: 'For growing teams scaling their technical hiring.',
      icon: Rocket,
      featured: true,
      features: [
        'Unlimited interviews',
        'Advanced AI scoring & hints',
        'Question library (500+ problems)',
        'HD Video & Screen sharing',
        'Candidate scorecards',
        'Priority support'
      ]
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'Bespoke features for large global organizations.',
      icon: Building2,
      features: [
        'Everything in Growth',
        'SSO / SAML authentication',
        'Custom data retention policies',
        'Detailed hiring analytics',
        'Dedicated account manager',
        'SLA guarantees'
      ]
    }
  ];

  return (
    <div className="pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">Simple Pricing for <br />Every Team</h1>
          <p className="text-text-secondary text-xl max-w-2xl mx-auto mb-10">
            Choose the plan that fits your hiring needs. All plans include 
            our core collaborative coding infrastructure.
          </p>

          <div className="flex items-center justify-center gap-4">
            <span className={`text-sm font-medium ${!isYearly ? 'text-text-primary' : 'text-text-secondary'}`}>Monthly</span>
            <button 
              onClick={() => setIsYearly(!isYearly)}
              className="w-12 h-6 bg-surface rounded-full p-1 relative flex items-center border border-white/10"
            >
              <motion.div 
                animate={{ x: isYearly ? 24 : 0 }}
                className="w-4 h-4 bg-primary rounded-full shadow-lg shadow-primary/20"
              />
            </button>
            <span className={`text-sm font-medium ${isYearly ? 'text-text-primary' : 'text-text-secondary'}`}>Yearly</span>
            <span className="bg-primary/20 text-primary text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Save 20%</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier) => (
            <motion.div
              key={tier.name}
              whileHover={{ y: -8 }}
              className={`p-8 rounded-3xl border ${
                tier.featured 
                  ? 'bg-surface border-primary shadow-2xl shadow-primary/10 relative scale-105 z-10' 
                  : 'bg-surface/50 border-white/5'
              }`}
            >
              {tier.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest"> Most Popular</div>
              )}
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-8 ${tier.featured ? 'bg-primary' : 'bg-surface border border-white/5'}`}>
                <tier.icon className={`w-6 h-6 ${tier.featured ? 'text-white' : 'text-primary'}`} />
              </div>
              <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
              <p className="text-text-secondary text-sm mb-8 leading-relaxed">{tier.description}</p>
              
              <div className="mb-8">
                <span className="text-4xl font-bold">{tier.price === 'Custom' ? 'Let\'s talk' : `$${tier.price}`}</span>
                {tier.price !== 'Custom' && <span className="text-text-secondary">/{isYearly ? 'yr' : 'mo'}</span>}
              </div>

              <button className={`w-full py-4 rounded-xl font-bold transition-all mb-10 ${tier.featured ? 'bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20' : 'bg-white/5 hover:bg-white/10 text-white border border-white/5'}`}>
                {tier.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
              </button>

              <div className="space-y-4">
                {tier.features.map((feature) => (
                  <div key={feature} className="flex gap-3 items-start text-sm text-text-secondary">
                    <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
