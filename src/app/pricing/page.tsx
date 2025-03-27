"use client";
import { Container, FlexBox, StyledTitle, StyledParagraph } from "@/components";
import { PrimaryButton } from "@/components/Button";
import styled from "styled-components";
import { useEffect, useState } from "react";
import AuthSidebar from "@/components/auth-sidebar";
import { useRouter } from 'next/navigation';

const PricingCard = styled.div`
  background: white;
  border-radius: 16px;
  padding: 32px;
  width: 300px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }

  @media (max-width: 768px) {
    width: 90%;
    margin: 0 auto;
  }
`;

const Price = styled.div`
  font-size: 36px;
  font-weight: 700;
  color: ${props => props.theme.token.colorPrimary};
  margin: 16px 0;
`;

const FeatureList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 24px 0;

  li {
    padding: 8px 0;
    color: #666;
    display: flex;
    align-items: center;
    gap: 8px;

    &:before {
      content: "✓";
      color: ${props => props.theme.token.colorPrimary};
    }
  }
`;

const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const PlanStatus = styled.span`
  color: #10b981;
  font-weight: 600;
  font-size: 14px;
`;

const ResponsiveFlexBox = styled(FlexBox)`
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    gap: 32px;
  }
`;

const PricingPage = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [activePlan, setActivePlan] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    setIsAuthenticated(!!token);
    // Get active plan from localStorage
    const savedPlan = localStorage.getItem("activePlan");
    console.log('Loading saved plan from localStorage:', savedPlan);
    if (savedPlan) {
      setActivePlan(savedPlan);
    }
  }, []);

  useEffect(() => {
    const checkPlanParam = () => {
      const urlParams = new URLSearchParams(window.location.search);
      const plan = urlParams.get('plan');
      console.log('Current plan from URL:', plan); // Debug log
      if (plan) {
        console.log('Setting active plan:', plan); // Debug log
        setActivePlan(plan);
        localStorage.setItem("activePlan", plan);
      }
    };

    checkPlanParam();
    
    // Add event listener for URL changes
    window.addEventListener('popstate', checkPlanParam);
    return () => window.removeEventListener('popstate', checkPlanParam);
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      console.log('Setting up EventSource');
      const authToken = localStorage.getItem('authToken');
      
      const setupEventSource = () => {
        const events = new EventSource(`/api/payment-events?token=${authToken}`, {
          withCredentials: true // Add this if needed for CORS
        });
        
        events.onopen = () => {
          console.log('EventSource connection opened with token:', authToken);
        };
        
        events.onmessage = (event) => {
          console.log('Received event:', event.data);
          
          // Ignore ping messages
          if (event.data === 'ping') {
            return;
          }
          
          try {
            const data = JSON.parse(event.data);
            // Check if plan data exists and update active plan
            if (data.plan) {
              console.log('Setting new active plan to:', data.plan);
              setActivePlan(data.plan);
              localStorage.setItem("activePlan", data.plan);
              
              // Only reload if it's a new plan
              if (data.isNewPlan) {
                window.location.reload();
              }
            }
          } catch (error) {
            console.error('Error parsing event data:', error);
          }
        };

        events.onerror = (error) => {
          console.error('EventSource error:', error);
          events.close();
          setTimeout(setupEventSource, 5000);
        };

        return events;
      };

      const events = setupEventSource();

      return () => {
        console.log('Cleaning up EventSource');
        events.close();
      };
    }
  }, [isAuthenticated]);

  useEffect(() => {
    console.log('Current activePlan:', activePlan); // Debug log
  }, [activePlan]);

  const handleGetStarted = async (planId: string) => {
    if (!isAuthenticated) {
      setDrawerVisible(true);
    } else {
      const authToken = localStorage.getItem('authToken');
      if (!authToken) return;

      try {
        // Create a checkout session with metadata
        const response = await fetch('/api/create-checkout-session', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            planId,
            authToken,
          }),
        });

        const { url } = await response.json();
        if (url) {
          window.open(url, '_blank');
        }
      } catch (error) {
        console.error('Error creating checkout session:', error);
      }
    }
  };

  return (
    <Container className="mt-5 mb-5">
      <FlexBox $direction="column" $align="center" className="mb-5">
        <StyledTitle level={2}>Choose Your Plan</StyledTitle>
        <StyledParagraph>
          Select the perfect plan for your 3D generation needs
        </StyledParagraph>
      </FlexBox>

      <ResponsiveFlexBox $justify="center" $gap="32">
        {/* Spark Plan */}
        <PricingCard>
          <TitleContainer>
            <StyledTitle level={3}>Spark</StyledTitle>
            {activePlan === 'spark' && <PlanStatus>(Active)</PlanStatus>}
          </TitleContainer>
          <Price>$2</Price>
          <StyledParagraph>Perfect for getting started</StyledParagraph>
          <FeatureList>
            <li>10 Credits (=30 Generations)</li>
            <li>Model Generations</li>
            <li>Texture Generations</li>
          </FeatureList>
          <PrimaryButton 
            block 
            size="large" 
            onClick={() => handleGetStarted('spark')}
            target="_blank"
          >
            Get Started
          </PrimaryButton>
        </PricingCard>

        {/* Ignite Plan */}
        <PricingCard>
          <TitleContainer>
            <StyledTitle level={3}>Ignite</StyledTitle>
            {activePlan === 'ignite' && <PlanStatus>(Active)</PlanStatus>}
          </TitleContainer>
          <Price>$15</Price>
          <StyledParagraph>For growing businesses</StyledParagraph>
          <FeatureList>
            <li>40 Credits (=120 Generations)</li>
            <li>Model Generations</li>
            <li>Texture Generations</li>
          </FeatureList>
          <PrimaryButton block size="large" type="primary" onClick={() => handleGetStarted('ignite')}>
            Get Started
          </PrimaryButton>
        </PricingCard>

        {/* Blaze Plan */}
        <PricingCard>
          <TitleContainer>
            <StyledTitle level={3}>Blaze</StyledTitle>
            {activePlan === 'blaze' && <PlanStatus>(Active)</PlanStatus>}
          </TitleContainer>
          <Price>$80</Price>
          <StyledParagraph>For power users</StyledParagraph>
          <FeatureList>
            <li>200 Credits (=600 Generations)</li>
            <li>Model Generations</li>
            <li>Texture Generations</li>
          </FeatureList>
          <PrimaryButton block size="large" onClick={() => handleGetStarted('blaze')}>
            Get Started
          </PrimaryButton>
        </PricingCard>
      </ResponsiveFlexBox>

      <AuthSidebar
        open={drawerVisible}
        onClose={() => setDrawerVisible(false)}
        setIsAuthenticated={setIsAuthenticated}
      />
    </Container>
  );
};

export default PricingPage; 