"use client";
import { Container, StyledTitle, StyledParagraph } from "@/components";
import styled from "styled-components";

const PolicyContainer = styled(Container)`
  padding: 60px 0;
`;

const InfoSection = styled.div`
  max-width: 800px;
  margin: 0 auto;
  background: white;
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
`;

const Section = styled.div`
  margin-bottom: 40px;
`;

const SubTitle = styled.h3`
  color: ${props => props.theme.token.colorPrimary};
  margin: 20px 0 10px;
`;

const UpdateDate = styled.p`
  color: #666;
  font-style: italic;
  margin-bottom: 30px;
`;

const Link = styled.a`
  color: ${props => props.theme.token.colorPrimary};
  text-decoration: underline;
  
  &:hover {
    opacity: 0.8;
  }
`;

// Add the rest of your privacy policy content here with the same structure as Impressum
// I'll show the beginning as an example:

const PrivacyPolicyPage = () => {
  return (
    <PolicyContainer>
      <InfoSection>
        <StyledTitle level={2}>Privacy Policy</StyledTitle>
        <UpdateDate>Last updated on March 19, 2025</UpdateDate>

        <Section>
          <StyledParagraph>
            This Privacy Statement describes how Dimensify manages personal data and personal information, and respects your privacy. This policy may be amended from time to time. We encourage visitors to and users of our sites to regularly review our Privacy Policy.
          </StyledParagraph>

          <StyledParagraph>
            All "Personal Information" (which is defined as any information that identifies or can be used to identify, contact, or locate the person to whom such information pertains) that we collect and maintain will be subject to this Privacy Policy, as amended from time to time.
          </StyledParagraph>

          <StyledParagraph>
            Dimensify and dimensify.ai is owned by Eurosys Informatics GmbH ("Eurosys"), a German Limited Company. When we refer to "Dimensify", "we", "us" or "our" in this privacy notice, we mean the Eurosys entity that acts as the controller or processor of your information, as explained in more detail in the "Entities Collecting Personal Information" section below.
          </StyledParagraph>
        </Section>

        <Section>
          <SubTitle>Collection of Personal Information</SubTitle>
          <StyledParagraph>
            As a visitor to the Site, you can engage in many activities without providing any Personal Information.
          </StyledParagraph>
          
          <StyledParagraph>
            However, when you register to use a Dimensify site and license content, order products or services as a Dimensify subscriber in order to provide the services to you, we may collect the following Personal Information from you:
          </StyledParagraph>
          
          <ul>
            <li>Contact information such as your name, phone number, address and email address;</li>
            <li>Billing information such as the number, expiration date, card type and billing address of your credit card;</li>
            <li>Demographic information such as your job title, job description and company name and company type; and</li>
            <li>Profile data, including your username and password, details about your activity on the Site, including search terms, plan purchases and the Content that you license.</li>
          </ul>
        </Section>

        {/* Continue with all other sections following the same pattern */}
        
        <Section>
          <SubTitle>Data Controller</SubTitle>
          <StyledParagraph>
            Eurosys Informatics GmbH<br />
            Platanenstr. 64<br />
            82024 Taufkirchen<br />
            Germany
          </StyledParagraph>
        </Section>
      </InfoSection>
    </PolicyContainer>
  );
};

export default PrivacyPolicyPage; 