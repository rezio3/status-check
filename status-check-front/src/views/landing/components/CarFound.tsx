import Text, { TextColor } from "../../../components/Text";
import "./CarFound.scss";

type CarFoundPropsType = {
  plateNumber: string;
};

const CarFound = ({ plateNumber }: CarFoundPropsType) => {
  return (
    <div className="car-found">
      <div className="car-found__header">
        <div>
          <Text className="car-found__title" color={TextColor.Muted}>
            Znaleziono pojazd
          </Text>
          <div className="plate-badge">
            <span className="plate-eu" aria-hidden="true">
              <span className="plate-eu__stars" />
              PL
            </span>
            <span className="plate-badge__number">{plateNumber}</span>
          </div>
        </div>
        <span className="car-found__status">
          <span className="car-found__dot" />W naprawie
        </span>
      </div>
      <Text color={TextColor.Muted} className="car-found__note">
        * Dane osobowe właściciela są ukryte ze względów prywatności.
      </Text>
    </div>
  );
};

export default CarFound;
