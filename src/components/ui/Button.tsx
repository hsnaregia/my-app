import type { ButtonProps } from '../../../types/navTypes';
import todoIcon from '../../assets/icons/icons8-to-do-64.png';
import progressIcon from '../../assets/icons/icons8-progress-64.png';
import doneIcon from '../../assets/icons/icons8-done-64.png';

const icons: Record<string, string> = {
  'icons8-to-do-64.png': todoIcon,
  'icons8-progress-64.png': progressIcon,
  'icons8-done-64.png': doneIcon,
};

export const Button = ({ name, img, onClick }: ButtonProps) => {
  return (
    <button
      type="button"
      className="group ml-10 flex w-[12dvw] cursor-pointer flex-row items-center gap-3 rounded-3xl border border-gray-200 bg-white px-4 py-3 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.03] hover:border-blue-400 hover:shadow-[0_8px_30px_rgba(59,130,246,0.25)] active:scale-95"
      onClick={onClick}
    >
      <span className="flex items-center justify-center transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
        <img src={icons[img] ?? todoIcon} width={40} height={40} alt="" />
      </span>
      <span className="text-sm font-semibold transition-colors duration-300 group-hover:text-blue-600">
        {name}
      </span>
    </button>
  );
};
