export const scrollToNextSection = (currentSectionId: string) => {
  const sections = ['section1', 'section2', 'section3', 'section4', 'section5', 'section6', 'section7'];
  const currentIndex = sections.indexOf(currentSectionId);
  
  if (currentIndex < sections.length - 1) {
    const nextSectionId = sections[currentIndex + 1];
    const nextElement = document.getElementById(nextSectionId);
    
    if (nextElement) {
      nextElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }
};
