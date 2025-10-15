import styles from './Section3.module.css';
import fish1 from '../../assets/IMG_1394.PNG';
import NextButton from '../NextButton/NextButton';
import { scrollToNextSection } from '../../utils/scrollUtils';
import '../../index.css';

export function Section3() {
  return (
    <div id="section3" className={styles.container}>
      <div className={styles.textContainer}>
        <h2 className={styles.stepTitle}>Step 2: Add Fish(মাছ - Machh)</h2>
        <p className={styles.paragraph}>
        In many Bengali weddings, when preparing the male representing fish (often the larger one in a pair), a cigarette is placed in its mouth. This is a lighthearted and symbolic gesture — it marks the fish as "male" and adds a playful touch to the dala presentation. Traditionally, small props like a bindi for the female fish or a cigarette for the male fish are used to distinguish their roles and bring humor into the ritual.
        While the symbolism of the cigarette isn't deeply religious, it reflects a blend of cultural creativity and humor in Bengali wedding customs, showing that these rituals are as much about joy and family laughter as they are about tradition.
        </p>
      </div>
      <div className={styles.imageContainer}>
        <img src={fish1} alt="Traditional Dala Tray" className={styles.image} />
      </div>
      <NextButton onClick={() => scrollToNextSection('section3')} />
    </div>
  );
}

export default Section3;
