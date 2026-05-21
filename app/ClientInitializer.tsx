'use client';

import { useEffect } from 'react';

export default function ClientInitializer() {
  useEffect(() => {
    // Initialize dark mode and make it available for Alpine
    const isDarkMode = localStorage.getItem('darkMode') === 'true' || 
                      (!localStorage.getItem('darkMode') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    }

    // Create Alpine data store for darkMode
    (window as any).Alpine = (window as any).Alpine || {};
    (window as any).Alpine.store('darkMode', {
      init() {
        this.isDark = isDarkMode;
      },
      toggle() {
        this.isDark = !this.isDark;
        localStorage.setItem('darkMode', this.isDark.toString());
        if (this.isDark) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      }
    });

    // Hide page loader after a short delay
    setTimeout(() => {
      const loader = document.querySelector('.page-loading');
      if (loader) {
        loader.classList.remove('active');
      }
    }, 1500);

    // Handle next step for signup form
    const handleNextStep = () => {
      const currentStepElement = document.getElementById('current-step');
      const currentStep = currentStepElement ? parseInt(currentStepElement.textContent || '1') : 1;
      
      if (currentStep < 4) {
        const stepIndicator = document.getElementById(`step-${currentStep}-indicator`);
        if (stepIndicator) {
          stepIndicator.classList.remove('bg-primary-600', 'text-white');
          stepIndicator.classList.add('bg-gray-300', 'dark:bg-gray-600', 'text-gray-500');
        }
        
        const currentStepContent = document.getElementById(`step-${currentStep}`);
        if (currentStepContent) {
          currentStepContent.classList.add('hidden');
        }
        
        const nextStep = currentStep + 1;
        const nextStepIndicator = document.getElementById(`step-${nextStep}-indicator`);
        if (nextStepIndicator) {
          nextStepIndicator.classList.remove('bg-gray-300', 'dark:bg-gray-600', 'text-gray-500');
          nextStepIndicator.classList.add('bg-primary-600', 'text-white');
        }
        
        const nextStepContent = document.getElementById(`step-${nextStep}`);
        if (nextStepContent) {
          nextStepContent.classList.remove('hidden');
        }
        
        if (currentStepElement) {
          currentStepElement.textContent = nextStep.toString();
        }
        
        const progressBar = document.getElementById('progress-bar');
        if (progressBar) {
          progressBar.style.width = `${nextStep * 25}%`;
        }
      }
    };

    const attachNextStepHandlers = () => {
      const allButtons = document.querySelectorAll('button');
      allButtons.forEach(btn => {
        const btnText = btn.textContent?.toLowerCase() || '';
        if (btnText.includes('next')) {
          btn.addEventListener('click', handleNextStep);
        }
      });
      
      const dataButtons = document.querySelectorAll('[data-action="next-step"]');
      dataButtons.forEach(btn => {
        btn.addEventListener('click', handleNextStep);
      });
    };

    attachNextStepHandlers();
    setTimeout(attachNextStepHandlers, 1000);

    return () => {
      const allButtons = document.querySelectorAll('button');
      allButtons.forEach(btn => {
        btn.removeEventListener('click', handleNextStep);
      });
      
      const dataButtons = document.querySelectorAll('[data-action="next-step"]');
      dataButtons.forEach(btn => {
        btn.removeEventListener('click', handleNextStep);
      });
    };
  }, []);

  return null;
}
