import Header from "../../../components/Header";
import Text from "../../../components/Text";
import Step1Image from "./media/carStep1.svg";
import Step2Image from "./media/carStep2.svg";
import Step3Image from "./media/carStep3.svg";

type HowItWorksStepType = {
  label: string;
  img: string;
  description: string;
};

const STEPS: HowItWorksStepType[] = [
  {
    label: "Zostaw auto",
    img: Step1Image,
    description: "Oddaj swój samochód do serwisu, który z nami współpracuje.",
  },
  {
    label: "Sprawdź status naprawy",
    img: Step2Image,
    description:
      "Wpisz numer rejestracyjny na naszej stronie i zobacz aktualny status naprawy.",
  },
  {
    label: "Odbierz auto",
    img: Step3Image,
    description:
      "Gdy naprawa zostanie zakończona, poinformujemy Cię o możliwości odbioru pojazdu.",
  },
];

const HowItWorks = () => {
  return (
    <section className="landing-section">
      <div className="landing-section__head">
        <Text as="span" className="landing-section__eyebrow">
          Jak to działa
        </Text>
        <Header as="h2" className="landing-section__title">
          Trzy proste kroki
        </Header>
      </div>
      <div className="steps">
        {STEPS.map((e, index) => (
          <div className="step-card" key={index}>
            <span className="step-card__number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="step-card__media">
              <img src={e.img} alt={e.label} />
            </div>
            <div className="step-card__body">
              <Header as="h3" className="step-card__title">
                {e.label}
              </Header>
              <Text className="step-card__desc">{e.description}</Text>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
