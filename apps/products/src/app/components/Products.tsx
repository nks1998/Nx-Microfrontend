import { Flex, Input, Table, Typography } from 'antd';
import { useEffect, useState } from 'react';

const { Title } = Typography;
const { Search } = Input;

const columns = [
  {
    title: 'ID',
    dataIndex: 'id',
    key: 'id',
    width: 50,
  },
  {
    title: 'Title',
    dataIndex: 'title',
    key: 'title',
  },
  {
    title: 'Sku',
    dataIndex: 'sku',
    key: 'sku',
  },
  {
    title: 'Category',
    dataIndex: 'category',
    key: 'category',
  },
  {
    title: 'Brand',
    dataIndex: 'brand',
    key: 'brand',
  },
  {
    title: 'Price',
    dataIndex: 'price',
    key: 'price',
  },
  {
    title: 'Rating',
    dataIndex: 'rating',
    key: 'rating'
  },
];

export function Products() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');

  const filteredUsers = (searchText: string) => {
    if (!searchText) return data;

    return data.filter((product: any) =>
      `${product.title} ${product.brand} ${product.category} ${product.sku}`
        .toLowerCase()
        .includes(searchText.toLowerCase())
    );
  };

  useEffect(() => {
    setLoading(true);

    fetch('https://dummyjson.com/products')
      .then((res) => res.json())
      .then((json) => {
        setData(json.products);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <Flex justify="space-between" align="center" style={{ marginBottom: 16 }}>
        <Title level={3} style={{ margin: '10px' }}>
          Products
        </Title>
        <Search
          placeholder="Search by title or brand"
          allowClear
          onSearch={(v) => setSearchText(v)}
          size="large"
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
