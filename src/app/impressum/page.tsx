"use client";
import { Container, StyledTitle, StyledParagraph } from "@/components";
import styled from "styled-components";

const ImpressumContainer = styled(Container)`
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

const ImpressumPage = () => {
  return (
    <ImpressumContainer>
      <InfoSection>
        <StyledTitle level={2}>Impressum</StyledTitle>
        <UpdateDate>Letzte Aktualisierung: 19. März 2025</UpdateDate>

        <Section>
          <SubTitle>Angaben gemäß § 5 TMG</SubTitle>
          <StyledParagraph>
            Eurosys Informatics GmbH<br />
            Platanenstr. 64<br />
            82024 Taufkirchen<br />
            Deutschland
          </StyledParagraph>
          
          <StyledParagraph>
            Registergericht: Amtsgericht München<br />
            Registernummer: HRB 271375
          </StyledParagraph>

          <StyledParagraph>
            <strong>Vertreten durch:</strong><br />
            Geschäftsführer: Khushbu Verma
          </StyledParagraph>

          <StyledParagraph>
            <strong>Kontakt:</strong><br />
            E-Mail: kv@eurosysinfo.com
          </StyledParagraph>
        </Section>

        <Section>
          <SubTitle>Legal Notice</SubTitle>
          <StyledParagraph>
            Information according to § 5 TMG<br />
            Eurosys Informatics GmbH<br />
            Platanenstr. 64<br />
            82024 Taufkirchen<br />
            Germany
          </StyledParagraph>

          <StyledParagraph>
            <strong>Represented by:</strong><br />
            Managing Director: Khushbu Verma
          </StyledParagraph>

          <StyledParagraph>
            <strong>Contact:</strong><br />
            Email: kv@eurosysinfo.com
          </StyledParagraph>
        </Section>

        <Section>
          <SubTitle>Rechtliche Hinweise</SubTitle>
          
          <SubTitle>1. Haftung für Inhalte</SubTitle>
          <StyledParagraph>
            Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
          </StyledParagraph>
          <StyledParagraph>
            Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
          </StyledParagraph>

          <SubTitle>2. Haftung für Links</SubTitle>
          <StyledParagraph>
            Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar.
          </StyledParagraph>
          <StyledParagraph>
            Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.
          </StyledParagraph>

          <SubTitle>3. Urheberrecht</SubTitle>
          <StyledParagraph>
            Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet.
          </StyledParagraph>
          <StyledParagraph>
            Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.
          </StyledParagraph>
        </Section>

        <Section>
          <SubTitle>Legal Disclaimers</SubTitle>

          <SubTitle>1. Content Liability</SubTitle>
          <StyledParagraph>
            As a service provider, we are responsible for our own content on these pages in accordance with § 7 paragraph 1 TMG (German Telemedia Act). According to §§ 8 to 10 TMG, however, we are not obligated to monitor transmitted or stored third-party information or to investigate circumstances that indicate illegal activity.
          </StyledParagraph>
          <StyledParagraph>
            Obligations to remove or block the use of information under general law remain unaffected. However, liability in this regard is only possible from the moment of knowledge of a specific legal violation. Upon becoming aware of such legal violations, we will remove this content immediately.
          </StyledParagraph>

          <SubTitle>2. Liability for Links</SubTitle>
          <StyledParagraph>
            Our offer contains links to external third-party websites, over whose content we have no influence. Therefore, we cannot assume any liability for these external contents. The respective provider or operator of the linked pages is always responsible for their content. The linked pages were checked for possible legal violations at the time of linking. Illegal content was not recognizable at the time of linking.
          </StyledParagraph>
          <StyledParagraph>
            However, a permanent control of the content of the linked pages is not reasonable without concrete evidence of a violation of law. If we become aware of any legal violations, we will remove such links immediately.
          </StyledParagraph>

          <SubTitle>3. Copyright</SubTitle>
          <StyledParagraph>
            The content and works created by the site operators on these pages are subject to German copyright law. The reproduction, editing, distribution, and any kind of exploitation outside the limits of copyright law require the written consent of the respective author or creator. Downloads and copies of this site are only permitted for private, non-commercial use.
          </StyledParagraph>
          <StyledParagraph>
            Insofar as the content on this site was not created by the operator, the copyrights of third parties are respected. In particular, third-party content is marked as such. Should you nevertheless become aware of a copyright infringement, please inform us accordingly. Upon becoming aware of any legal violations, we will remove such content immediately.
          </StyledParagraph>
        </Section>

        <Section>
          <SubTitle>EU-Streitschlichtung / EU Dispute Resolution</SubTitle>
          <StyledParagraph>
            Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer">https://ec.europa.eu/consumers/odr/</a>
          </StyledParagraph>
          <StyledParagraph>
            The European Commission provides a platform for online dispute resolution (ODR): <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer">https://ec.europa.eu/consumers/odr/</a>
          </StyledParagraph>
        </Section>
      </InfoSection>
    </ImpressumContainer>
  );
};

export default ImpressumPage; 