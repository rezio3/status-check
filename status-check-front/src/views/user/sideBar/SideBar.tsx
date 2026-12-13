import Divider from "../../../components/Divider";
import SidebarButton from "../../../components/SidebarButton";
import Text from "../../../components/Text";
import "./SideBar.scss";

type SideBarPropsType = {
  userName: string;
};
const SideBar = ({ userName }: SideBarPropsType) => {
  return (
    <div className="user-sidebar d-flex flex-row" style={{ width: 220 }}>
      <div className="d-flex flex-column gap-3 w-100 pe-3">
        <div className="user-sidebar__pilot">
          <span className="user-sidebar__avatar" aria-hidden="true" />
          <div className="d-flex flex-column overflow-hidden">
            <span className="user-sidebar__label">Pilot</span>
            <Text className="user-sidebar__name me-2" as="span">
              {userName}
            </Text>
          </div>
        </div>
        <div className="d-flex flex-column gap-1">
          <SidebarButton label="Dashboard" />
          <SidebarButton label="Profil" />
          <SidebarButton label="Archiwum" />
        </div>
      </div>
      <Divider variant="right" />
    </div>
  );
};

export default SideBar;
