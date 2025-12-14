import { Flex, Input, Table, Typography } from 'antd';
import { useEffect, useState } from 'react';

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
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Address',
    dataIndex: 'address',
    key: 'address',
  },
  {
    title: 'Country',
    dataIndex: 'country',
    key: 'country',
  },
  {
    title: 'Employee',
    dataIndex: 'employeeCount',
    key: 'employeeCount',
  },
  {
    title: 'Industry',
    dataIndex: 'industry',
    key: 'industry',
  },
  {
    title: 'Domain',
    dataIndex: 'domain',
    key: 'domain',
  },
  {
    title: 'CEO',
    dataIndex: 'ceoName',
    key: 'ceoName',
  },
];

export function Companies() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');

  const filteredUsers = (searchText: string) => {
    if (!searchText) return data;

    return data.filter((user: any) =>
      `${user.name} ${user.country} ${user.industry} ${user.domain} ${user.ceoName}`
        .toLowerCase()
        .includes(searchText.toLowerCase())
    );
  };

  useEffect(() => {
    setLoading(true);

    fetch('https://json-placeholder.mock.beeceptor.com/companies')
      .then((res) => res.json())
      .then((json) => {
        setData(json);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <Flex justify="space-between" align="center" style={{ marginBottom: 16 }}>
        <Title level={3} style={{ margin: '10px' }}>
          Companies
        </Title>
        <Search
          placeholder="Search by name or country"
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
