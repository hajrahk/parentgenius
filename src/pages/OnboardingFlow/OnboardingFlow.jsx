import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import OnboardingLayout from '../../components/OnboardingLayout/OnboardingLayout';
import ChecklistStep from '../../components/ChecklistStep/ChecklistStep';
import FormStep from '../../components/FormStep/FormStep';
import NumberStep from '../../components/NumberStep/NumberStep';
import SliderStep from '../../components/SliderStep/SliderStep';
import ScaleStep from '../../components/ScaleStep/ScaleStep';
import YesNoStep from '../../components/YesNoStep/YesNoStep';
import Modal from '../../components/Modal/Modal';

const TOTAL_STEPS = 10;

function OnboardingFlow() {
  const [currentStep, setCurrentStep] = useState(10);
  const [answers, setAnswers] = useState({});
  const [activeModal, setActiveModal] = useState(null); // null, 'notifications', 'rating'
  const navigate = useNavigate();

  const handleNext = (stepKey, data) => {
    const updatedAnswers = { ...answers, [stepKey]: data };
    setAnswers(updatedAnswers);

    if (currentStep < TOTAL_STEPS) {
      setCurrentStep(currentStep + 1);
    } else {
      console.log('Onboarding complete! Final answers:', updatedAnswers);
      setActiveModal('notifications');
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleNotificationsResponse = () => {
    setActiveModal('rating');
  };

  const handleRatingResponse = () => {
    setActiveModal(null);
    navigate('/');
  };

  return (
    <>
      <OnboardingLayout currentStep={currentStep} totalSteps={TOTAL_STEPS}>
        {currentStep === 1 && (
          <FormStep onNext={(data) => handleNext('profile', data)} />
        )}

        {currentStep === 2 && (
          <NumberStep
            question="How many children do you have?"
            onNext={(data) => handleNext('childrenCount', data)}
            onBack={handleBack}
          />
        )}

        {currentStep === 3 && (
          <SliderStep
            childrenCount={answers.childrenCount || 1}
            onNext={(data) => handleNext('childrenAges', data)}
            onBack={handleBack}
          />
        )}

        {currentStep === 4 && (
          <ChecklistStep
            question="Are you a:"
            options={['Single Parent', 'Married/Partnered', 'Co-Parenting (divorced/separated)', 'Guardian/Grandparent', 'Other']}
            allowOther={true}
            singleSelect={true}
            onNext={(data) => handleNext('parentType', data)}
            onBack={handleBack}
          />
        )}

        {currentStep === 5 && (
          <ChecklistStep
            question="What would you most like to improve over the next 30 days?"
            options={['Family communication', 'Handling tantrums/meltdowns', 'Co-Parenting (divorced/separated)', 'Screen time control', 'Discipline consistency', 'Teen attitude/respect', 'Sibling rivalry', 'Building character/responsibility', 'Sleep routines', 'Homework focus', 'Confidence/self-esteem', 'Other']}
            onNext={(data) => handleNext('improveGoals', data)}
            onBack={handleBack}
          />
        )}

        {currentStep === 6 && (
          <ChecklistStep
            question="What are your top 3 values you want your children to learn?"
            options={['Respect', 'Kindness', 'Integrity', 'Discipline', 'Emotional control', 'Responsibility', 'Gratitude', 'Self-worth', 'Faith/Spirituality', 'Other']}
            maxSelect={3}
            onNext={(data) => handleNext('values', data)}
            onBack={handleBack}
          />
        )}

        {currentStep === 7 && (
          <ChecklistStep
            question="What are your biggest struggles right now?"
            options={['Emotional outbursts', 'Defiance/disrespect', 'Lack of routines', 'Social media issues', 'My partner and I are not on the same page', 'No cooperation with chores/schoolwork', 'I feel overwhelmed and unsure of what to do', 'Other']}
            onNext={(data) => handleNext('struggles', data)}
            onBack={handleBack}
          />
        )}

        {currentStep === 8 && (
          <ScaleStep
            question="How confident do you feel in your parenting skills today?"
            min={1}
            max={5}
            onNext={(data) => handleNext('confidence', data)}
            onBack={handleBack}
          />
        )}

        {currentStep === 9 && (
          <YesNoStep
            question="Would you be open to receiving weekly tips, tools, and progress reports by email?"
            onNext={(data) => handleNext('emailOptIn', data)}
            onBack={handleBack}
          />
        )}

        {currentStep === 10 && (
          <ChecklistStep
            question="Tell us about your current needs"
            options={['Need to tune-up my parenting skills', 'Learn more Parenting tools', 'Lack of routines', 'Just need help with one issue', 'Need to know whats working with other parents', 'Need more Resources', 'Need Marriage help', 'Need a professional therapist']}
            buttonText="Let's Get To Work"
            onNext={(data) => handleNext('currentNeeds', data)}
            onBack={handleBack}
          />
        )}
      </OnboardingLayout>

      {activeModal === 'notifications' && (
        <Modal
          title="Turn On Notifications"
          icon="🔔"
          description="Turn on notifications to get daily tips, reminders, and updates tailored just for you."
          buttonText="Allow"
          onButtonClick={handleNotificationsResponse}
        />
      )}

  {activeModal === 'rating' && (
  <Modal
    title="Rate Us"
    showStars={true}
    buttonText="I will do Later"
    onButtonClick={handleRatingResponse}
    onRate={(rating) => console.log('User rated:', rating)}
  />
)}
    </>
  );
}

export default OnboardingFlow;