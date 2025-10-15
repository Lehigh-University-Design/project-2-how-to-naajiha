
import styles from './Section7.module.css';
import fish1 from '../../assets/IMG_1397 2.PNG';
import NextButton from '../NextButton/NextButton';
import { scrollToNextSection } from '../../utils/scrollUtils';
import '../../index.css';

export function Section7() {
  return (
    <div id="section7" className={styles.container}>
      
      
      <div className={styles.textContainer}>
        <h2 className={styles.stepTitle}>Step 6: Add Jasmine (বেলি ফুল –  Beli Phool) </h2>
        <p className={styles.paragraph}>
        Jasmine flowers (বেলি ফুল – beli phool) are often used to decorate wedding dalas because of their sweet fragrance, delicate beauty, and cultural symbolism. In Bengali tradition, jasmine represents purity, love, and auspicious beginnings, making it especially fitting for a marriage ceremony.
The white blossoms also create a striking contrast against the colorful sarees, cloths, and gifts arranged in the dala, adding both elegance and freshness. Beyond their symbolism, the scent of jasmine is believed to bring calmness and joy, helping set a festive and sacred atmosphere for the occasion.
Using jasmine flowers in the dala is not just about decoration — it ties the ritual to nature, beauty, and the blessings of a harmonious married life.
        </p>
      </div>
      <div className={styles.imageContainer}>
        <img src={fish1} alt="Traditional Dala Tray" className={styles.image} />
      </div>
      
    </div>
  );
}

export default Section7;
