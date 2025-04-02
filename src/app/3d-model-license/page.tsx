"use client";
import { Container, StyledTitle, StyledParagraph } from "@/components";
import styled from "styled-components";

const LicenseContainer = styled(Container)`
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
  font-weight: 600;
`;

const UpdateDate = styled.p`
  color: #666;
  font-style: italic;
  margin-bottom: 30px;
`;

const EmailLink = styled.a`
  color: ${props => props.theme.token.colorPrimary};
  text-decoration: underline;
  
  &:hover {
    opacity: 0.8;
  }
`;

const Address = styled.div`
  margin: 16px 0;
  padding-left: 16px;
  border-left: 2px solid ${props => props.theme.token.colorPrimary};
`;

const StyledList = styled.ul`
  margin: 16px 0 16px 20px;
  list-style-type: disc;
  
  li {
    margin-bottom: 8px;
    color: ${props => props.theme.token.colorText};
  }
`;

const SubSection = styled.div`
  margin: 16px 0;
  padding-left: 16px;
`;

const NestedList = styled(StyledList)`
  margin-left: 40px;
`;

const NumberedList = styled.ol`
  margin: 16px 0 16px 20px;
  list-style-type: decimal;
  
  li {
    margin-bottom: 16px;
    color: ${props => props.theme.token.colorText};
  }
`;

const AlphaList = styled.ol`
  margin: 16px 0 16px 20px;
  list-style-type: lower-alpha;
  
  li {
    margin-bottom: 8px;
    color: ${props => props.theme.token.colorText};
  }
`;

const RomanList = styled.ol`
  margin: 16px 0 16px 20px;
  list-style-type: lower-roman;
  
  li {
    margin-bottom: 8px;
    color: ${props => props.theme.token.colorText};
  }
`;

const ModelLicensePage = () => {
  return (
    <LicenseContainer>
      <InfoSection>
        <StyledTitle level={2}>Dimensify 3D Model License</StyledTitle>
        <UpdateDate>Last updated on March 19, 2025</UpdateDate>

        <Section>
          <StyledParagraph>
            This is a legally binding agreement between licensee ("you"), and Dimensify regarding your rights to use 3D Models from the Site under this license. "You" refers to the purchasing entity, whether that is a natural person who must be at least 18 years of age, or a corporate entity. The rights granted in this agreement are granted to the purchasing entity, its parent company, and its majority owned affiliates on a "royalty free" basis, which means that after a Purchase, there are no future royalties or payments that are required. This agreement incorporates by reference the Terms of Use as such.
          </StyledParagraph>
        </Section>

        <Section>
          <SubTitle>I. Introduction & Definitions</SubTitle>
          <SubTitle>Definitions</SubTitle>
          <StyledParagraph>
            This agreement is intended to be easy to understand, and to provide clarity for using 3D Models in the work you create ("Creations"). Over the years, Dimensify has been asked many questions about how 3D Models may be used in Creations, and we have attempted to answer those questions in this agreement.
          </StyledParagraph>

          <StyledParagraph>
            Some words in this agreement are given specific meanings. Words that appear initially in quotations, such as "you" and "Creations", are defined in the text preceding the word. Other capitalized words are defined below:
          </StyledParagraph>

          <StyledList>
            <li>
              <strong>"3D Model"</strong> is the collection of one or more digital files, packaged in the form of a product on the Site that can be identified by a 3D Model ID, and that is made available to you for Purchase on the Site. A 3D Model may include 3D Model files, geometry, texture maps, materials, motion captures, renderings and other constituent files related to the 3D Model data and its representation.
            </li>
            <li>
              <strong>"Site"</strong> refers to the Dimensify websites, API's, software applications or any approved means or utility either currently in existence or in the future; the software and source code used by Dimensify to provide such services; user interface layouts, designs, images, text, knowledgebase articles, program offers; site information provided in reports (such as popular keyword searches); and all other intellectual property protected under copyright, trademark, patent, publicity, or any other proprietary right.
            </li>
            {/* Continue with other definitions */}
          </StyledList>
        </Section>

        <Section>
          <SubTitle>II. License Rights</SubTitle>
          <NumberedList>
            <li>
              <strong>Ownership.</strong> Dimensify does not grant title or ownership in 3D Models. All rights in 3D Models not expressly granted in this agreement are reserved by Dimensify for itself and its licensors.
            </li>
            <li>
              <strong>Rights Granted.</strong> For 3D Models, Dimensify grants to you a non-exclusive, perpetual, worldwide right and license to copy, distribute, reproduce, adapt, publicly display, publicly perform, digitally perform, transmit, broadcast, telecast, advertise, create derivative works, and market 3D Models within Creations in the uses authorized in this agreement. You may request authorization for a use not covered by this agreement ("New Use") by writing <EmailLink href="mailto:kv@eurosysinfo.com">kv@eurosysinfo.com</EmailLink>. Dimensify is authorized to approve a New Use if Dimensify finds in its sole judgment that the New Use is substantially similar to another established use in this agreement and authorizes the New Use in writing.
            </li>
            <li>
              <strong>Rights Granted When Sharing 3D Models.</strong> If you Purchase as an employee of a corporate entity, sharing Purchased 3D Models with other employees of your corporate entity is allowed. Examples of allowed sharing include storing files on a networked hard drive, and aggregating 3D Models for later use in future Creations. You are responsible for any downstream distribution, use, or misuse by a recipient of a shared 3D Models. In all cases, sharing 3D Models with external people or entities is only allowed in the following situations, and with the following restrictions:
              <AlphaList>
                <li>
                  In the production of a Creation owned by you, if you are working in collaboration with external parties, and there is a need to share 3D Models for the development and production of your Creation, sharing 3D Models with those external parties is allowed. Any external party that receives 3D Models may only use 3D Models on your Creations and must take reasonable care to secure and limit access to 3D Models to that purpose.
                </li>
                <li>
                  In the production of a Creation owned by another entity ("your Client"), if you are working as a contractor and need to share 3D Models with your Client, or any external parties working with your Client, sharing 3D Models is allowed, subject to the restriction that all parties may use 3D Models only for your Client's particular Creation, and for successive versions of your Client's Creation, such as sequel Computer Games or movies that utilize the same 3D Models. All parties must take reasonable care to secure and limit access to 3D Models to the parties working on your Client's Creation. For all other use by any party, 3D Models must be Purchased again to create a new license agreement governing that use.
                </li>
              </AlphaList>
            </li>
            <li>
              <strong>Editorial Use Restriction for Some 3D Models.</strong> The following restrictions apply to any 3D Model with an "Editorial Uses Only" label on its Product Page. Permitted use of Depicted Intellectual Property in such 3D Models is limited to news reporting in Creations of some cultural, editorial, journalistic, or otherwise newsworthy value, including news reporting on television and the internet. A second permitted use is use within an academic setting, limited to teaching, scholarship, and research. This restriction does not apply if you have the needed authorization to use the Depicted Intellectual Property for your Creation, such as if you are owner of the Depicted Intellectual Property, or the advertising team, hired party, or licensee of the Depicted Intellectual Property owner.
            </li>
            <li>
              <strong>Depicted Intellectual Property.</strong> Dimensify does not own or license any Depicted Intellectual Property. Dimensify does not in any way make any representations or warranties about Depicted Intellectual Property associated with 3D Models. You are solely responsible for determining the need for and, if appropriate, obtaining any needed clearance, consent, or release to use any Depicted Intellectual Property in your Creations.
            </li>
            <li>
              <strong>Creations of Imagery.</strong>
              <StyledParagraph>
                <strong>Permitted Uses of Creations of Imagery.</strong> Subject to the following restrictions, you may use Creations of Imagery within news, film, movies, television programs, video projects, multi-media projects, theatrical display, software user interfaces; architectural renderings, Computer Games, virtual worlds, simulation and training environments; corporate communications, marketing collateral, tradeshow promotional items, booth decorations and presentations; pre-visualizations, product prototyping and research; mobile, web, print, television, and billboard advertising; online and electronic publications of blogs, literature, social media, and email campaigns; website designs and layouts, desktop and mobile wallpapers, screensavers, toolbar skins; books, magazines, posters, greeting cards; apparel items, brochures, framed or printed artwork, household items, office items, lenticular prints, product packaging and manufactured products.
              </StyledParagraph>
              <StyledParagraph>
                <strong>Restrictions on Permitted Uses of Creations of Imagery.</strong>
              </StyledParagraph>
              <AlphaList>
                <li>
                  <strong>Stock Media Clearinghouse.</strong> You may NOT publish or distribute Creations of Imagery through another stock media clearinghouse, for example as part of an online marketplace for photography, clip art, or design templates.
                </li>
                <li>
                  <strong>Promotional Images.</strong> Images displayed for the promotion a 3D Model on its Product Page ("Promotional Images") may be used in Creations of Imagery, provided that the 3D Model itself has been Purchased and subject to the following restrictions:
                  <RomanList>
                    <li>You may NOT use a Promotional Image that has any added element which is not included as part of the 3D Model...</li>
                    <li>You may NOT use any Promotional Image that has a logo, mark, watermark, attribution, copyright or other notice superimposed on the image without prior approval from Dimensify Support.</li>
                  </RomanList>
                </li>
                {/* Continue with remaining restrictions */}
              </AlphaList>
            </li>
          </NumberedList>
        </Section>

        {/* Would you like me to continue with the remaining sections? */}
      </InfoSection>
    </LicenseContainer>
  );
};

export default ModelLicensePage; 