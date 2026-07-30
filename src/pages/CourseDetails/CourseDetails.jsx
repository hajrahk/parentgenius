import { useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import CourseCard from '../../components/CourseCard/CourseCard';
import styles from './CourseDetails.module.css';
import familyImage from '../../assets/images/family.png';

const chapters = Array.from({ length: 5 }).map((_, i) => ({
  number: String(i + 1).padStart(2, '0'),
  title: 'Introduction',
  description: 'Subscribe to unlock all 2 key ideas from book.',
}));

const recommendedData = {
  category: 'Parenting Guidance',
  duration: '3 Month',
  title: 'Step-by-Step Parenting and Children Guidance',
  description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
  image: familyImage,
};

function CourseDetails() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  return (
    <div>
      <Navbar />

      <div className={styles.videoWrapper}>
        <img src={familyImage} alt="Course video" className={styles.videoImage} />
        <div className={styles.videoOverlay}>
          <p className={styles.topicLabel}>Topic Name (Time and Territory Management)</p>
          <button className={styles.playButton} onClick={() => setIsPlaying(!isPlaying)}>
            {isPlaying ? '⏸' : '▶'}
          </button>
        </div>
        <div className={styles.progressRow}>
          <span>04:34</span>
          <div className={styles.progressBar}>
            <div className={styles.progressFill}></div>
          </div>
          <span>36:34</span>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.main}>
          <div className={styles.titleRow}>
            <div>
              <h1 className={styles.title}>Project Management for the Unofficial Project Manager</h1>
              <div className={styles.instructorRow}>
                <span className={styles.avatar}>👤</span>
                <div>
                  <p className={styles.instructorName}>James Wood</p>
                  <p className={styles.instructorSub}>A FranklinCovey Title</p>
                </div>
              </div>
            </div>
            <button
              className={styles.bookmarkBtn}
              onClick={() => setIsSaved(!isSaved)}
            >
              {isSaved ? '🔖' : '📑'}
            </button>
          </div>

          <div className={styles.aboutBox}>
            <h3>About this Topic</h3>
            <p>Getting Along (2022) describes the importance of workplace interactions and their effects on productivity and creativity.</p>
            <p>Getting Along (2022) describes the importance of workplace interactions and their effects on productivity and creativity.</p>
            <p>Getting Along (2022) describes the importance of workplace interactions and their effects on productivity and creativity.</p>
          </div>

          <h3 className={styles.chaptersHeading}>56 Chapters</h3>
          <div className={styles.chaptersList}>
            {chapters.map((chapter) => (
              <div key={chapter.number} className={styles.chapterItem}>
                <span className={styles.chapterNumber}>{chapter.number}</span>
                <div className={styles.chapterInfo}>
                  <p className={styles.chapterTitle}>{chapter.title}</p>
                  <p className={styles.chapterDescription}>{chapter.description}</p>
                </div>
                <span className={styles.lockIcon}>🔒</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.sidebar}>
          <div className={styles.infoRow}>
            <span className={styles.infoBadge}>🕐 18 min</span>
            <span className={styles.infoBadge}>💡 6 key ideas</span>
          </div>

          <div className={styles.tagsRow}>
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} className={styles.tag}>Child Growth</span>
            ))}
          </div>

          <div className={styles.includedBox}>
            <h4>This Course included</h4>
            <p>✅ Lorem Ipsum</p>
            <p>✅ Lorem Ipsum</p>
            <p>✅ Lorem Ipsum</p>
          </div>

          <div className={styles.trainingBox}>
            <h4>Training 5 or more people</h4>
            <p>Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively...</p>
          </div>

          <div className={styles.shareBox}>
            <h4>Share this course</h4>
            <div className={styles.shareIcons}>
              <span>🐦</span>
              <span>📘</span>
              <span>📺</span>
              <span>📷</span>
              <span>✈️</span>
              <span>💬</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.classroomBanner}>
        <div className={styles.classroomText}>
          <h2>Everything you can do in a physical classroom, <span>you can do with ParentGenius</span></h2>
          <p>TOTC's school management software helps traditional and online schools manage scheduling, attendance, payments and virtual classrooms all in one secure cloud-based system.</p>
          <a href="#">Learn more</a>
        </div>
        <div className={styles.classroomImage}>
          <img src={familyImage} alt="Classroom" />
        </div>
      </div>

      <div className={styles.recommendedSection}>
        <h2 className={styles.recommendedHeading}>Recommended for you</h2>
        <div className={styles.recommendedGrid}>
          {[1, 2, 3, 4].map((i) => (
            <CourseCard key={i} {...recommendedData} />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default CourseDetails;