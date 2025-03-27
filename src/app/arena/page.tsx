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
import ReactConfetti from 'react-confetti';
import { useWindowSize } from 'react-use';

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

const RewardMessage = styled.div`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(255, 255, 255, 0.95);
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  text-align: center;
  animation: fadeIn 0.5s ease-out;

  @keyframes fadeIn {
    from { opacity: 0; transform: translate(-50%, -40%); }
    to { opacity: 1; transform: translate(-50%, -50%); }
  }
`;

const RewardTitle = styled.h2`
  color: ${props => props.theme.token.colorPrimary};
  margin-bottom: 1rem;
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
  const [rewards, setRewards] = useState<number | null>(null);
  const [showReward, setShowReward] = useState(false);
  const { width, height } = useWindowSize();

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
      setRewards(data.rewards);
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

  useEffect(() => {
    console.log('Rewards value:', rewards);
    if (rewards && rewards > 0) {
      console.log('Showing reward animation');
      setShowReward(true);
      const timer = setTimeout(() => {
        setShowReward(false);
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [rewards]);

  const handleQRUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files || !event.target.files[0]) {
      console.log('No file selected');
      return;
    }

    const file = event.target.files[0];
    console.log('File selected:', file.name, file.type); // Debug log

    // Validate file type
    if (!file.type.startsWith('image/')) {
      notification.error({
        message: 'Invalid File',
        description: 'Please upload an image file',
        duration: 3,
        placement: 'top'
      });
      return;
    }

    const formData = new FormData();
    formData.append('qr', file);

    try {
      console.log('Uploading QR code...'); // Debug log
      const response = await fetch(`${API.backendBase}/arena/submit-qr`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        },
        body: formData
      });

      console.log('Response status:', response.status); // Debug log
      const data = await response.json();
      console.log('Response data:', data); // Debug log
      
      if (response.ok) {
        notification.success({
          message: 'QR Code Submitted!',
          description: 'Your submission has been recorded.',
          duration: 5,
          placement: 'top'
        });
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
      console.error('Upload error:', error); // Debug log
      notification.error({
        message: 'Error',
        description: 'Failed to submit QR code. Please try again.',
        duration: 3,
        placement: 'top'
      });
    }

    // Clear the input
    event.target.value = '';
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
      {showReward && (
        <>
          <ReactConfetti
            width={width}
            height={height}
            numberOfPieces={200}
            recycle={true}
            run={showReward}
            colors={['#FFD700', '#87d068', '#108ee9']}
            style={{ position: 'fixed', top: 0, left: 0, zIndex: 1001 }}
          />
          <RewardMessage>
            <RewardTitle>🎉 Congratulations!</RewardTitle>
            <StyledParagraph>
              You've earned {rewards} free generations as a reward!
            </StyledParagraph>
          </RewardMessage>
        </>
      )}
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