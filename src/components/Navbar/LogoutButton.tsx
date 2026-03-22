import { signout } from '@/actions/auth';

type LogoutButtonProps = {
  variant?: 'primary' | 'secondary' | 'info' | 'danger';
};

const LogoutButton: React.FC<LogoutButtonProps> = ({ variant }) => {
  return (
    <form action={signout}>
      <button type="submit" className="button" data-variant={variant || ''}>
        Logout
      </button>
    </form>
  );
};

export default LogoutButton;
