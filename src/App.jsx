import { useState } from 'react';
import Header from './components/Header';
import WelcomePage from './pages/WelcomePage';
import S01IntroGarden from './pages/lessons/S01IntroGarden';
import S02QuestionGarden from './pages/lessons/S02QuestionGarden';
import S03PicturePark from './pages/lessons/S03PicturePark';
import S04HobbyWorld from './pages/lessons/S04HobbyWorld';
import S05LikesDislikes from './pages/lessons/S05LikesDislikes';
import S06QuestionQuest from './pages/lessons/S06QuestionQuest';
import S07ComparingPictures from './pages/lessons/S07ComparingPictures';
import S08ConversationTown from './pages/lessons/S08ConversationTown';
import S09OpinionsPreferences from './pages/lessons/S09OpinionsPreferences';

export default function App() {
  const [currentPage, setCurrentPage] = useState('welcome');
  const [soundEnabled, setSoundEnabled] = useState(true);

  return (
    <div className="app-shell">
      <Header
        currentPage={currentPage}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
        onGoHome={() => setCurrentPage('welcome')}
      />

      {currentPage !== 'welcome' && (
        <nav
          aria-label="Lesson switcher"
          style={{
            maxWidth: '1120px',
            margin: '0.75rem auto 0',
            padding: '0 1.25rem',
            display: 'flex',
            gap: '0.5rem',
            flexWrap: 'wrap',
          }}
        >
          <button
            type="button"
            onClick={() => setCurrentPage('s01')}
            style={{
              padding: '0.4rem 0.95rem',
              borderRadius: '9999px',
              fontWeight: 800,
              fontSize: '0.9rem',
              backgroundColor: currentPage === 's01' ? '#1F5FBF' : '#FFFFFF',
              color: currentPage === 's01' ? '#FFFFFF' : '#1F5FBF',
              border: '2px solid #1F5FBF',
            }}
          >
            S-01: Introducing Myself
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage('s02')}
            style={{
              padding: '0.4rem 0.95rem',
              borderRadius: '9999px',
              fontWeight: 800,
              fontSize: '0.9rem',
              backgroundColor: currentPage === 's02' ? '#1F5FBF' : '#FFFFFF',
              color: currentPage === 's02' ? '#FFFFFF' : '#1F5FBF',
              border: '2px solid #1F5FBF',
            }}
          >
            S-02: Answering Personal Questions
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage('s03')}
            style={{
              padding: '0.4rem 0.95rem',
              borderRadius: '9999px',
              fontWeight: 800,
              fontSize: '0.9rem',
              backgroundColor: currentPage === 's03' ? '#1F5FBF' : '#FFFFFF',
              color: currentPage === 's03' ? '#FFFFFF' : '#1F5FBF',
              border: '2px solid #1F5FBF',
            }}
          >
            S-03: Describing Pictures
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage('s04')}
            style={{
              padding: '0.4rem 0.95rem',
              borderRadius: '9999px',
              fontWeight: 800,
              fontSize: '0.9rem',
              backgroundColor: currentPage === 's04' ? '#1F5FBF' : '#FFFFFF',
              color: currentPage === 's04' ? '#FFFFFF' : '#1F5FBF',
              border: '2px solid #1F5FBF',
            }}
          >
            S-04: Talking About Hobbies
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage('s05')}
            style={{
              padding: '0.4rem 0.95rem',
              borderRadius: '9999px',
              fontWeight: 800,
              fontSize: '0.9rem',
              backgroundColor: currentPage === 's05' ? '#1F5FBF' : '#FFFFFF',
              color: currentPage === 's05' ? '#FFFFFF' : '#1F5FBF',
              border: '2px solid #1F5FBF',
            }}
          >
            S-05: Likes and Dislikes
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage('s06')}
            style={{
              padding: '0.4rem 0.95rem',
              borderRadius: '9999px',
              fontWeight: 800,
              fontSize: '0.9rem',
              backgroundColor: currentPage === 's06' ? '#1F5FBF' : '#FFFFFF',
              color: currentPage === 's06' ? '#FFFFFF' : '#1F5FBF',
              border: '2px solid #1F5FBF',
            }}
          >
            S-06: Asking Questions
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage('s07')}
            style={{
              padding: '0.4rem 0.95rem',
              borderRadius: '9999px',
              fontWeight: 800,
              fontSize: '0.9rem',
              backgroundColor: currentPage === 's07' ? '#1F5FBF' : '#FFFFFF',
              color: currentPage === 's07' ? '#FFFFFF' : '#1F5FBF',
              border: '2px solid #1F5FBF',
            }}
          >
            S-07: Comparing Pictures
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage('s08')}
            style={{
              padding: '0.4rem 0.95rem',
              borderRadius: '9999px',
              fontWeight: 800,
              fontSize: '0.9rem',
              backgroundColor: currentPage === 's08' ? '#1F5FBF' : '#FFFFFF',
              color: currentPage === 's08' ? '#FFFFFF' : '#1F5FBF',
              border: '2px solid #1F5FBF',
            }}
          >
            S-08: Simple Conversations
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage('s09')}
            style={{
              padding: '0.4rem 0.95rem',
              borderRadius: '9999px',
              fontWeight: 800,
              fontSize: '0.9rem',
              backgroundColor: currentPage === 's09' ? '#1F5FBF' : '#FFFFFF',
              color: currentPage === 's09' ? '#FFFFFF' : '#1F5FBF',
              border: '2px solid #1F5FBF',
            }}
          >
            S-09: Opinions &amp; Preferences
          </button>
        </nav>
      )}

      {currentPage === 'welcome' && (
        <WelcomePage onStartAdventure={() => setCurrentPage('s01')} />
      )}
      {currentPage === 's01' && (
        <S01IntroGarden
          soundEnabled={soundEnabled}
          onBackToMap={() => setCurrentPage('welcome')}
        />
      )}
      {currentPage === 's02' && (
        <S02QuestionGarden
          soundEnabled={soundEnabled}
          onBackToWelcome={() => setCurrentPage('welcome')}
        />
      )}
      {currentPage === 's03' && (
        <S03PicturePark
          soundEnabled={soundEnabled}
          onBackToWelcome={() => setCurrentPage('welcome')}
        />
      )}
      {currentPage === 's04' && (
        <S04HobbyWorld
          soundEnabled={soundEnabled}
          onBackToWelcome={() => setCurrentPage('welcome')}
        />
      )}
      {currentPage === 's05' && (
        <S05LikesDislikes
          soundEnabled={soundEnabled}
          onBackToWelcome={() => setCurrentPage('welcome')}
        />
      )}
      {currentPage === 's06' && (
        <S06QuestionQuest
          soundEnabled={soundEnabled}
          onBackToWelcome={() => setCurrentPage('welcome')}
        />
      )}
      {currentPage === 's07' && (
        <S07ComparingPictures
          soundEnabled={soundEnabled}
          onBackToWelcome={() => setCurrentPage('welcome')}
        />
      )}
      {currentPage === 's08' && (
        <S08ConversationTown
          soundEnabled={soundEnabled}
          onBackToWelcome={() => setCurrentPage('welcome')}
        />
      )}
      {currentPage === 's09' && (
        <S09OpinionsPreferences
          soundEnabled={soundEnabled}
          onBackToWelcome={() => setCurrentPage('welcome')}
        />
      )}
    </div>
  );
}
