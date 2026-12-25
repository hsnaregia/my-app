import logo from '../../assets/icons/logo.png';
import moonIcon from '../../assets/icons/icons8-moon-30.png';
import backIcon from '../../assets/icons/icons8-back-to-30.png';

export const SidebarHeader = () => {
  return (
    <div className="flex h-[10vh] flex-row items-center justify-evenly">
      <img src={logo} alt="My Doist logo" />
      <h2>My Doist</h2>
      <img src={moonIcon} alt="Night mode" className="h-5 w-5" />
      <img src={backIcon} alt="Close sidebar" className="h-5 w-5" />
    </div>
  );
};
