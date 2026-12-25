import { Button } from '../ui/Button';

export const Nav = () => {
  return (
    <nav className="m-2 flex h-[15vh] flex-col justify-evenly p-2" aria-label="Task views">
      <Button name="Todo" img="icons8-to-do-64.png" />
      <Button name="Progression" img="icons8-progress-64.png" />
    </nav>
  );
};
