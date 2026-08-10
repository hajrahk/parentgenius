import { useNavigate } from 'react-router-dom';
import styles from './CoursesSidebar.module.css';

const childAges = ['Newborn (0-3mo)', 'Infant (3-11mo)', 'Toddler (1-3 yrs)', 'Child (4-12yrs)', 'Teen (13+)'];
const topics = [
  'Tantrums & Emotional Regulation', 'Sleep & Routines', 'Discipline & Boundaries',
  'Screen Time & Technology', 'Chores', 'Parent-Child Communication',
  'Anxiety, Worry & Mental Health', 'Sibling Relationships', 'Co-Parenting & Divorce',
  'Social Skills & Friendships', 'School & Learning Support', 'Behavior Issues',
  'Confidence & Self-Esteem', 'Puberty & Development', 'Parent Burnout & Self-Care',
];

function CoursesSidebar({ selectedAge, setSelectedAge, selectedTopics, setSelectedTopics }) {
  const navigate = useNavigate();

  const toggleTopic = (topic) => {
    if (selectedTopics.includes(topic)) {
      setSelectedTopics(selectedTopics.filter((t) => t !== topic));
    } else {
      setSelectedTopics([...selectedTopics, topic]);
      navigate(`/topic-results?topic=${encodeURIComponent(topic)}`);
    }
  };

  return (
    <div className={styles.sidebar}>
      <h3 className={styles.heading}>Courses by Topic</h3>

      <div className={styles.box}>
        <p className={styles.boxTitle}>Child Age</p>
        <div className={styles.ageGrid}>
          {childAges.map((age) => (
            <button
              key={age}
              className={selectedAge === age ? styles.ageActive : styles.age}
              onClick={() => setSelectedAge(selectedAge === age ? null : age)}
            >
              {age}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.box}>
        <p className={styles.boxTitle}>Topics</p>
        {topics.map((topic) => (
          <label key={topic} className={styles.topicRow}>
            <input
              type="checkbox"
              checked={selectedTopics.includes(topic)}
              onChange={() => toggleTopic(topic)}
            />
            {topic}
          </label>
        ))}
      </div>
    </div>
  );
}

export default CoursesSidebar;