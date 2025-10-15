
import styles from './Section4.module.css';
import fish1 from '../../assets/IMG_1395.PNG';
import NextButton from '../NextButton/NextButton';
import { scrollToNextSection } from '../../utils/scrollUtils';
import '../../index.css';

export function Section4() {
  return (
    <div id="section4" className={styles.container}>
      
      <div className={styles.imageContainer}>
        <img src={fish1} alt="Traditional Dala Tray" className={styles.image} />
      </div>
      <div className={styles.textContainer}>
        <h2 className={styles.stepTitle}>Step 3: Add the cloth (কাপড় - Kapor)</h2>
        <p className={styles.paragraph}>
        The foundation of your wedding dala is the tray itself. Traditionally, dalas are woven from bamboo or cane and can be found in most local Bangladeshi or Indian markets, especially in shops that sell household or wedding supplies. If you're abroad, you can source similar trays from South Asian grocery stores, cultural boutiques, or online marketplaces that specialize in traditional crafts. Choose a sturdy, flat dala that's large enough to hold your gifts and easy to decorate with fabric, flowers, or wrapping materials.
        </p>
      </div>
      <NextButton onClick={() => scrollToNextSection('section4')} />
    </div>
  );
}

export default Section4;
