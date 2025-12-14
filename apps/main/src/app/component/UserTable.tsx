import { Flex, Input, Table, Typography } from 'antd';
import { useEffect, useState } from 'react';

type User = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  gender: string;
};

const { Title } = Typography;
const { Search } = Input;

const columns = [
  {
    title: 'ID',
    dataIndex: 'id',
    key: 'id',
    width: 70,
  },
  {
    title: 'First Name',
    dataIndex: 'firstName',
    key: 'firstName',
  },
  {
    title: 'Last Name',
    dataIndex: 'lastName',
    key: 'lastName',
  },
  {
    title: 'Email',
    dataIndex: 'email',
    key: 'email',
  },
  {
    title: 'Age',
    dataIndex: 'age',
    key: 'age',
    width: 80,
  },
  {
    title: 'Gender',
    dataIndex: 'gender',
    key: 'gender',
    width: 100,
  },
];

export function UsersTable() {
  const [data, setData] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');

  const filteredUsers = (searchText: string) => {
    if (!searchText) return data;

    return data.filter((user) =>
      `${user.firstName} ${user.lastName} ${user.email}`
        .toLowerCase()
        .includes(searchText.toLowerCase())
    );
  };

  useEffect(() => {
    setLoading(true);

    fetch('https://dummyjson.com/users')
      .then((res) => res.json())
      .then((json) => {
        setData(json.users);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <Flex justify="space-between" align="center" style={{ marginBottom: 16 }}>
        <Title level={3} style={{ margin: '10px' }}>
          Users
        </Title>
        <Search
          placeholder="Search by name or email"
          allowClear
          onSearch={(v) => setSearchText(v)}
          size='large'
          style={{ maxWidth: 400 }}
        />
      </Flex>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={filteredUsers(searchText)}
        loading={loading}
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
}
