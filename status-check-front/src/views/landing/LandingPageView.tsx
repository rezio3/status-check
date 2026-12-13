import Header from "../../components/Header";
import { useMutation } from "@tanstack/react-query";
import { apiFetch } from "../../api/client";
import CarFound from "./components/CarFound";
import Text, { TextColor } from "../../components/Text";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutlineOutlined";
import FeatureBadge from "./components/FeatureBadge";
import PlateSearch from "./components/PlateSearch";
import HowItWorks from "./howItWorks/HowItWorks";
import Perks from "./perks/Perks";
import "./LandingPageView.scss";

type PublicCarData = {
  plateNumber: string;
  vin: string;
};

const LandingPageView = () => {
  const searchCarMutation = useMutation<PublicCarData, Error, string>({
    mutationFn: (plate: string) =>
      apiFetch<PublicCarData>(
        `/cars/public/${encodeURIComponent(plate.trim())}`,
      ),
  });

  const handleSearch = (plateNumberInputValue: string) => {
    if (!plateNumberInputValue.trim()) return;
    searchCarMutation.mutate(plateNumberInputValue);
  };

  return (
    <div className="landing w-100">
      <section className="landing-hero">
        <div className="landing-hero__glow landing-hero__glow--primary" />
        <div className="landing-hero__glow landing-hero__glow--secondary" />
        <div className="landing-hero__orbits" aria-hidden="true">
          <span className="landing-hero__orbit landing-hero__orbit--1">
            <span className="landing-hero__satellite" />
          </span>
          <span className="landing-hero__orbit landing-hero__orbit--2">
            <span className="landing-hero__satellite landing-hero__satellite--violet" />
          </span>
        </div>
        <div className="landing-hero__moon" aria-hidden="true" />
        <div className="landing-hero__planet" aria-hidden="true" />
        <div className="container d-flex flex-column align-items-center">
          <div className="landing-hero__content d-flex flex-column align-items-center">
            <FeatureBadge />
            <Header as="h1" className="landing-hero__title text-center">
              Sprawdź status naprawy{" "}
              <span className="landing-gradient-text">swojego auta</span>
            </Header>
            <Text
              className="landing-hero__subtitle text-center"
              color={TextColor.Muted}
            >
              Wprowadź numer rejestracyjny i dowiedz się na jakim etapie jest
              naprawa Twojego pojazdu
            </Text>
            <PlateSearch
              isPending={searchCarMutation.isPending}
              onSearch={handleSearch}
            />
            {searchCarMutation.isError && (
              <div className="landing-alert" role="alert">
                <ErrorOutlineIcon fontSize="small" />
                <Text color={TextColor.Danger}>
                  {searchCarMutation.error.message}
                </Text>
              </div>
            )}
            {searchCarMutation.isSuccess && searchCarMutation.data && (
              <CarFound plateNumber={searchCarMutation.data.plateNumber} />
            )}
          </div>
        </div>
      </section>
      <div className="container">
        <HowItWorks />
        <Perks />
      </div>
    </div>
  );
};

export default LandingPageView;
