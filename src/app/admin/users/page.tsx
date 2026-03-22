import { getAllUsers } from '@/actions/users';
import Table from '@/components/dashboard/Table';
import { formatDate } from '@/utils/formatters';

const UserPage = async () => {
  const users = await getAllUsers();

  return (
    <>
      <h1>Users</h1>

      <Table>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Sign Up At</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map(({ id, name, email, createdAt }, index) => (
              <tr key={id}>
                <td>{index + 1}</td>
                <td>{name}</td>
                <td>{email}</td>
                <td>{formatDate(createdAt)}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td className="text-center" colSpan={4}>
                No user.
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </>
  );
};

export default UserPage;
