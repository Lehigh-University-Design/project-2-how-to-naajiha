import styles from './Section5.module.css';
import fish1 from '../../assets/IMG_1404.PNG';
import NextButton from '../NextButton/NextButton';
import { scrollToNextSection } from '../../utils/scrollUtils';
import '../../index.css';

export function Section5() {
  return (
    <div id="section5" className={styles.container}>
      <div className={styles.textContainer}>
        <h2 className={styles.stepTitle}>Step 4: Dress The Bride in a Saree (শাড়ি) - Sharee</h2>
        <p className={styles.paragraph}>
        The female fish in the wedding dala is traditionally dressed in a miniature saree to symbolize the bride. Just like the cigarette marks the male fish, the saree marks the female fish and turns the pair into a playful representation of the couple about to be married.
This custom is both symbolic and fun: the saree highlights femininity, auspiciousness, and the cultural importance of the bride's attire in a Bengali wedding. Families often get creative — wrapping the fish in a small piece of red or gold cloth, adding bindis, or even jewelry, to make the "bride fish" look festive.
Ultimately, this practice isn't about the fish itself, but about the joy of decorating and celebrating, turning a simple gift of fish into a symbolic blessing for the newlyweds' life together.
        </p>
      </div>
      <div className={styles.imageContainer}>
        <img src={fish1} alt="Traditional Dala Tray" className={styles.image} />
      </div>
      <NextButton onClick={() => scrollToNextSection('section5')} />
    </div>
  );
}

export default Section5;
