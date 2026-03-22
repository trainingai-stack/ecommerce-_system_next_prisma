import { getUserInfo } from '@/actions/users';
import { getUserViewHistory } from '@/actions/viewHistory';
import UserInfoForm from '@/components/UserInfoForm';
import ViewHistory from '@/components/ViewHistory';
import { verifySession } from '@/lib/session';

const ProfilePage = async () => {
  const session = await verifySession();

  if (!session?.userId) {
    return (
      <div className="text-center mt-l-xl">
        <p>请先登录</p>
      </div>
    );
  }

  const [user, viewHistory] = await Promise.all([
    getUserInfo(session.userId),
    getUserViewHistory(session.userId)
  ]);

  return (
    <>
      <h1>个人中心</h1>
      
      {/* 用户信息 */}
      <section className="mt-l-xl">
        <h2>基本信息</h2>
        {user ? (
          <UserInfoForm user={user} />
        ) : (
          <p className="text-center mt-l-xl">No user info.</p>
        )}
      </section>

      {/* 浏览历史 */}
      <ViewHistory history={viewHistory} userId={session.userId} />
    </>
  );
};

export default ProfilePage;
