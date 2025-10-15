
import styles from './Section6.module.css';
import fish1 from '../../assets/IMG_1403 2.PNG';
import NextButton from '../NextButton/NextButton';
import { scrollToNextSection } from '../../utils/scrollUtils';
import '../../index.css';

export function Section6() {
  return (
    <div id="section6" className={styles.container}>
      
      <div className={styles.imageContainer}>
        <img src={fish1} alt="Traditional Dala Tray" className={styles.image} />
      </div>
      <div className={styles.textContainer}>
        <h2 className={styles.stepTitle}>Step 5: Dress the Groom in a Lungi (লুঙ্গি - Lungi)</h2>
        <p className={styles.paragraph}>
        Just as the bride fish is dressed in a saree, the groom fish is often dressed in a lungi to represent the groom. The lungi is a traditional male garment in Bengal, simple yet deeply tied to everyday life and cultural identity. By clothing the fish in a lungi, families humorously "marry" the male and female fish, turning them into playful stand-ins for the actual bride and groom.
This custom adds a lighthearted touch to the ritual. While the saree and lungi aren't religious symbols, they embody the spirit of Bengali culture — celebrating marriage not only with formality but also with humor, creativity, and joy. The decorated fish become more than just gifts of prosperity and fertility; they also serve as a canvas for family artistry and tradition.
        </p>
      </div>
      <NextButton onClick={() => scrollToNextSection('section6')} />
    </div>
  );
}

export default Section6;
