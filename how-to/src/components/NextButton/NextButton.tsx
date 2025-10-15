import styles from './NextButton.module.css';

interface NextButtonProps {
  onClick: () => void;
}

function NextButton({ onClick }: NextButtonProps) {
  return (
    <button className={styles.nextButton} onClick={onClick}>
      Next
    </button>
  );
}

export default NextButton;
