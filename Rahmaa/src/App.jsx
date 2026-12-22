import React, { useMemo, useState } from 'react';
import './App.css';
import GameHub from './assets/pages/GameHub';
import PatternGame from './assets/pages/PatternGame';
import WritingAndUnderstanding from './assets/pages/WritingAndUnderstanding';
import WritingActivities from './assets/pages/WritingActivities';
import Speak from './assets/pages/Speak';
import MyVideos from './assets/pages/MyVideos';
import CalmDown from './assets/pages/CalmDown';
import DailyReport from './assets/pages/DailyReport';
import DoctorReport from './assets/pages/DoctorReport';
import Activities from './assets/pages/Activities';
import MyAchievements from './assets/pages/MyAchievements';

const DEFAULT_ACHIEVEMENTS = {
  'five-activities': true,
  'watched-video': true,
  'write-understand': false,
  'social-situations': false,
  'solved-story': false,
};

const TRACKED_ACTIVITY_IDS = [
  'trace-letter',
  'build-word',
  'pattern-match',
  'calm-stories',
  'my-videos-watch',
  'speak-practice',
];

const ACHIEVEMENT_TO_ACTIVITY_MAP = {
  'trace-letter': 'trace-letter',
  'build-word': 'build-word',
  'pattern-game': 'pattern-match',
  'pattern-match': 'pattern-match',
  'calm-down': 'calm-stories',
  'calm-stories': 'calm-stories',
  'solved-story': 'calm-stories',
  'watched-video': 'my-videos-watch',
  'my-videos-watch': 'my-videos-watch',
  'speak-need': 'speak-practice',
  'speak-practice': 'speak-practice',
};

function App() {
  const [currentPage, setCurrentPage] = useState('game-hub');
  const [selectedActivity, setSelectedActivity] = useState('trace-letter');

  const [stars, setStars] = useState(() => {
    try {
      const saved = window.localStorage.getItem('app_total_stars');
      if (saved !== null && saved !== '') {
        const parsed = Number(saved);
        if (!Number.isNaN(parsed)) return parsed;
      }
    } catch {
      // تجاهل أخطاء التخزين
    }
    return 20;
  });

  const [unlockedAchievements, setUnlockedAchievements] = useState(() => {
    try {
      const saved = window.localStorage.getItem('app_unlocked_achievements');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          return { ...DEFAULT_ACHIEVEMENTS, ...parsed };
        }
      }
    } catch {
      // تجاهل أخطاء التخزين
    }
    return DEFAULT_ACHIEVEMENTS;
  });

  const [completedActivities, setCompletedActivities] = useState(() => {
    try {
      const saved = window.localStorage.getItem('app_completed_activities');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // تجاهل أخطاء التخزين
    }
    return {};
  });

  const completedActivitiesCount = useMemo(
    () =>
      TRACKED_ACTIVITY_IDS.filter((id) => Boolean(completedActivities[id])).length,
    [completedActivities]
  );

  const handleEarnStars = (amount, achievementId = null) => {
    const safeAmount = Number(amount) || 0;
    const mappedActivityId = achievementId
      ? ACHIEVEMENT_TO_ACTIVITY_MAP[achievementId] || null
      : null;

    if (safeAmount > 0) {
      setStars((prev) => {
        const next = prev + safeAmount;
        try {
          window.localStorage.setItem('app_total_stars', String(next));
        } catch {
          // تجاهل أخطاء التخزين
        }
        return next;
      });
    }

    if (achievementId) {
      setUnlockedAchievements((prev) => {
        const next = {
          ...prev,
          [achievementId]: true,
        };
        try {
          window.localStorage.setItem(
            'app_unlocked_achievements',
            JSON.stringify(next)
          );
        } catch {
          // تجاهل أخطاء التخزين
        }
        return next;
      });
    }

    if (mappedActivityId && safeAmount > 0) {
      setCompletedActivities((prev) => {
        const next = {
          ...prev,
          [mappedActivityId]: true,
        };
        try {
          window.localStorage.setItem(
            'app_completed_activities',
            JSON.stringify(next)
          );
        } catch {
          // تجاهل أخطاء التخزين
        }
        return next;
      });
    }
  };

  const handleStartActivity = (_focusSection, activityId) => {
    if (activityId) {
      setSelectedActivity(activityId);
    } else {
      setSelectedActivity('trace-letter');
    }
    setCurrentPage('writing-activities');
  };

  return (
    <div className="App">
      {currentPage === 'game-hub' && (
        <GameHub
          onBack={() => setCurrentPage('my-achievements')}
          onSelectPatternGame={() => setCurrentPage('pattern-game')}
          onSelectWritingUnderstanding={() => setCurrentPage('writing-understanding')}
        />
      )}

      {currentPage === 'pattern-game' && (
        <PatternGame
          onBack={() => setCurrentPage('game-hub')}
          onNext={() => setCurrentPage('writing-understanding')}
          onEarnStars={handleEarnStars}
        />
      )}

      {currentPage === 'writing-understanding' && (
        <WritingAndUnderstanding
          onBack={() => setCurrentPage('pattern-game')}
          onNext={() => setCurrentPage('writing-activities')}
          onStartActivity={handleStartActivity}
          onEarnStars={handleEarnStars}
        />
      )}

      {currentPage === 'writing-activities' && (
        <WritingActivities
          initialActivity={selectedActivity}
          onBack={() => setCurrentPage('writing-understanding')}
          onNext={() => setCurrentPage('speak')}
          onEarnStars={handleEarnStars}
        />
      )}

      {currentPage === 'speak' && (
        <Speak
          onBack={() => setCurrentPage('writing-activities')}
          onNext={() => setCurrentPage('my-videos')}
          onEarnStars={handleEarnStars}
        />
      )}

      {currentPage === 'my-videos' && (
        <MyVideos
          onBack={() => setCurrentPage('speak')}
          onNext={() => setCurrentPage('calm-down')}
          onEarnStars={handleEarnStars}
        />
      )}

      {currentPage === 'calm-down' && (
        <CalmDown
          onBack={() => setCurrentPage('my-videos')}
          onNext={() => setCurrentPage('daily-report')}
          onEarnStars={handleEarnStars}
        />
      )}

      {currentPage === 'daily-report' && (
        <DailyReport
          onBack={() => setCurrentPage('calm-down')}
          onNext={() => setCurrentPage('doctor-report')}
          onOpenActivities={() => setCurrentPage('activities')}
          onOpenDoctorReport={() => setCurrentPage('doctor-report')}
          onEarnStars={handleEarnStars}
        />
      )}

      {currentPage === 'activities' && (
        <Activities
          onBack={() => setCurrentPage('daily-report')}
          onNext={() => setCurrentPage('doctor-report')}
          onStartActivity={handleStartActivity}
          onNavigatePage={(pageId) => setCurrentPage(pageId)}
          completedActivities={completedActivities}
          onEarnStars={handleEarnStars}
        />
      )}

      {currentPage === 'doctor-report' && (
        <DoctorReport
          onBack={() => setCurrentPage('daily-report')}
          onNext={() => setCurrentPage('my-achievements')}
          onOpenAchievements={() => setCurrentPage('my-achievements')}
          totalStars={stars}
          unlockedAchievements={unlockedAchievements}
          completedActivitiesCount={completedActivitiesCount}
          totalActivitiesCount={TRACKED_ACTIVITY_IDS.length}
          onEarnStars={handleEarnStars}
        />
      )}

      {currentPage === 'my-achievements' && (
        <MyAchievements
          onBack={() => setCurrentPage('doctor-report')}
          onNext={() => setCurrentPage('game-hub')}
          totalStars={stars}
          unlockedAchievements={unlockedAchievements}
        />
      )}
    </div>
  );
}

export default App;