import { getUserInfo } from '@/actions/users';
import UserInfoForm from '@/components/UserInfoForm';
import { verifySession } from '@/lib/session';

const ProfilePage = async () => {
  const session = await verifySession();

  const user = await getUserInfo(session?.userId);

  return (
    <>
      <h1>User Profile</h1>
      {user ? (
        <UserInfoForm user={user} />
      ) : (
        <p className="text-center mt-l-xl">No user info.</p>
      )}
    </>
  );
};

export default ProfilePage;
