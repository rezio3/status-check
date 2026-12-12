import Text from "../../../components/Text";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import WatchLaterIcon from "@mui/icons-material/WatchLater";
import NotificationsIcon from "@mui/icons-material/Notifications";
import Header from "../../../components/Header";

const Perks = () => {
  const items = [
    {
      icon: <VerifiedUserIcon />,
      header: "Bezpieczne dane",
      description: "Twoje dane są u nas bezpieczne i chronione.",
    },
    {
      icon: <WatchLaterIcon />,
      header: "Aktualizacje na bieżąco",
      description: "Status naprawy aktualizowany w czasie rzeczywistym.",
    },
    {
      icon: <NotificationsIcon />,
      header: "Powiadomienia",
      description: "Otrzymasz powiadomienie, gdy auto będzie gotowe.",
    },
  ];
  return (
    <section className="perks">
      {items.map((perk) => (
        <div className="perks__item" key={perk.header}>
          <div className="perks__icon">{perk.icon}</div>
          <div>
            <Header as="h3" className="perks__title">
              {perk.header}
            </Header>
            <Text className="perks__desc">{perk.description}</Text>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Perks;
