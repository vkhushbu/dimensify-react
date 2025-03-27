"use client";
import { Container, FlexBox, StyledTitle, StyledParagraph } from "@/components";
import styled from "styled-components";
import { useState, useEffect } from "react";
import { PrimaryButton } from "@/components/Button";
import { Card, Progress, Spin, App } from 'antd';
import { FaTrophy, FaQrcode, FaMedal } from 'react-icons/fa';
import { API } from "@/utils";
import { checkAuth } from "@/utils/auth-check";
import { time } from "console";

const ArenaContainer = styled(Container)`
  padding: 40px 0;
`;

const HeroSection = styled.div`
  text-align: center;
  margin-bottom: 60px;
`;

const CompetitionCard = styled(Card)`
  width: 100%;
  max-width: 800px;
  margin: 0 auto 40px;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
`;

const LeaderboardCard = styled(Card)`
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  border-radius: 16px;
  background: #fff;
`;

const LeaderboardItem = styled.div<{ $isCurrentUser?: boolean }>`
  display: flex;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #eee;
  background: ${props => props.$isCurrentUser ? 'rgba(0, 0, 0, 0.02)' : 'transparent'};

  &:last-child {
    border-bottom: none;
  }
`;

const Rank = styled.span`
  font-size: 18px;
  font-weight: bold;
  width: 40px;
`;

const Username = styled.span`
  flex: 1;
  margin-left: 16px;
`;

const Score = styled.span`
  font-weight: bold;
  color: ${props => props.theme.token.colorPrimary};
`;

const QRUploadSection = styled.div`
  text-align: center;
  margin: 20px 0;
`;

const TimeRemaining = styled.div`
  text-align: center;
  margin: 20px 0;
  font-size: 18px;
  color: ${props => props.theme.token.colorPrimary};
`;

interface LeaderboardEntry {
  username: string;
  score: number;
  rank: number;
}

const ArenaPage = () => {
  const { notification } = App.useApp();
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [timeRemaining, setTimeRemaining] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [currentUserRank, setCurrentUserRank] = useState<number | null>(null);
  const [weeklyProgress, setWeeklyProgress] = useState(0);

  const fetchLeaderboard = async () => {
    try {
      const response = await fetch(`${API.backendBase}/arena/leaderboard`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        }
      });
      console.log(response);
      const responseData = await response.json();
      const data = responseData.data
      console.log(data);
      setLeaderboard(data.leaderboard);
      setCurrentUserRank(data.currentUserRank);
      setWeeklyProgress(data.weeklyProgress);
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!checkAuth()) return;
    
    // Just fetch the data immediately
    fetchLeaderboard();

    // Update time remaining
    const updateTimeRemaining = () => {
      const now = new Date();
      const endOfWeek = new Date();
      endOfWeek.setDate(endOfWeek.getDate() + (7 - endOfWeek.getDay()));
      endOfWeek.setHours(23, 59, 59, 999);
      
      const diff = endOfWeek.getTime() - now.getTime();
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      
      setTimeRemaining(`${days}d ${hours}h remaining`);
    };

    updateTimeRemaining();
    const interval = setInterval(updateTimeRemaining, 1000 * 60); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const handleQRUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files || !event.target.files[0]) return;

    const file = event.target.files[0];
    const formData = new FormData();
    formData.append('qr', file);

    try {
      const response = await fetch(`${API.backendBase}/arena/submit-qr`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        },
        body: formData
      });

      const data = await response.json();
      
      if (response.ok) {
        notification.success({
          message: 'QR Code Submitted!',
          description: 'Your submission has been recorded.',
          duration: 5,
          placement: 'top'
        });
        // Refresh leaderboard after successful submission
        fetchLeaderboard();
      } else {
        notification.error({
          message: 'Submission Failed',
          description: data.message || 'Please try again.',
          duration: 3,
          placement: 'top'
        });
      }
    } catch (error) {
      notification.error({
        message: 'Error',
        description: 'Failed to submit QR code. Please try again.',
        duration: 3,
        placement: 'top'
      });
    }
  };

  if (isLoading) {
    return (
      <App>
        <ArenaContainer>
          <FlexBox $justify="center" $align="center" style={{ height: '400px' }}>
            <Spin size="large" />
          </FlexBox>
        </ArenaContainer>
      </App>
    );
  }

  return (
    <App>
      <ArenaContainer>
        <HeroSection>
          <StyledTitle level={2}>Creator's Arena</StyledTitle>
          <StyledParagraph>
            Submit your QR codes and compete for the Creator's Cup! 
            Win free generations and exclusive rewards.
          </StyledParagraph>
        </HeroSection>

        <CompetitionCard>
          <TimeRemaining>
            <FaTrophy style={{ marginRight: '8px', color: '#FFD700' }} />
            {timeRemaining}
          </TimeRemaining>
          
          <Progress 
            percent={weeklyProgress} 
            status="active"
            strokeColor={{
              '0%': '#108ee9',
              '100%': '#87d068',
            }}
          />

          <QRUploadSection>
            <input
              type="file"
              accept="image/*"
              onChange={handleQRUpload}
              style={{ display: 'none' }}
              id="qr-upload"
            />
            <PrimaryButton
              type="primary"
              icon={<FaQrcode />}
              onClick={() => document.getElementById('qr-upload')?.click()}
            >
              Submit QR Code
            </PrimaryButton>
          </QRUploadSection>
        </CompetitionCard>

        <LeaderboardCard title={
          <FlexBox $align="center" $gap="8">
            <FaMedal style={{ color: '#FFD700' }} />
            <span>Weekly Leaderboard</span>
          </FlexBox>
        }>
          {currentUserRank && (
            <LeaderboardItem $isCurrentUser={true}>
              <Rank>{currentUserRank}</Rank>
              <Username>Your Position</Username>
              <Score>Current Rank</Score>
            </LeaderboardItem>
          )}
          
          {leaderboard.map((entry, index) => (
            <LeaderboardItem 
              key={index}
              $isCurrentUser={entry.rank === currentUserRank}
            >
              <Rank>{entry.rank}</Rank>
              <Username>{entry.username}</Username>
              <Score>{entry.score} QR codes</Score>
            </LeaderboardItem>
          ))}
        </LeaderboardCard>
      </ArenaContainer>
    </App>
  );
};

export default ArenaPage;