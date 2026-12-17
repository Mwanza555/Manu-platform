type HomeCarouselControlsProps = {
  label: "Projet" | "Service";
  current: string;
  previous: () => void;
  next: () => void;
};

const HomeCarouselControls = ({ label, current, previous, next }: HomeCarouselControlsProps) => (
  <div className="home-carousel-controls">
    <button type="button" className="manu-arrow" aria-label={`${label} précédent`} onClick={previous}>
      <span aria-hidden="true">←</span>
    </button>
    <button type="button" className="manu-arrow" aria-label={`${label} suivant`} onClick={next}>
      <span aria-hidden="true">→</span>
    </button>
    <span className="sr-only" aria-live="polite">{current}</span>
  </div>
);

export default HomeCarouselControls;

