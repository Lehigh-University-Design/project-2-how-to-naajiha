
import styles from './Section2.module.css';
import fish1 from '../../assets/IMG_1398.PNG';
import NextButton from '../NextButton/NextButton';
import { scrollToNextSection } from '../../utils/scrollUtils';
import '../../index.css';

export function Section2() {
  return (
    <div id="section2" className={styles.container}>
      
      <div className={styles.imageContainer}>
        <img src={fish1} alt="Traditional Dala Tray" className={styles.image} />
      </div>
      <div className={styles.textContainer}>
        <h2 className={styles.stepTitle}>Step 2: Add Fish(মাছ - Machh)</h2>
        <p className={styles.paragraph}>
        One of the most symbolic elements of a Bengali wedding dala is the inclusion of fish, especially ilish (hilsa) or rui (rohu). In Bengali culture, fish represents prosperity, fertility, and good fortune — so gifting it during weddings is both auspicious and traditional.
        Typically, a pair of fish is placed in a decorated dala and adorned with colorful cloth, turmeric paste, flowers, and sometimes even ornaments to make them look festive. In some families, the fish are arranged in a way that they "face each other," symbolizing harmony between the couple.
        If sourcing fresh fish is not practical (especially for those abroad), some families use frozen or symbolic versions like clay or wooden fish models, keeping the spirit of the ritual intact while adapting to modern contexts.
        </p>
      </div>
      <NextButton onClick={() => scrollToNextSection('section2')} />
    </div>
  );
}

export default Section2;
