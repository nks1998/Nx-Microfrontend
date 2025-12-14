import { Flex, Layout, Menu } from 'antd';
import {
  ReadOutlined,
  DingtalkOutlined,
  ProductOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { useLocation, useNavigate } from 'react-router-dom';

const { Sider } = Layout;

export function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <Sider width={220} collapsible>
      <Flex align="center" justify="center" style={{ padding: '16px 0 10px' }}>
        <DingtalkOutlined style={{ fontSize: 50, color: 'white' }} />
      </Flex>
      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[location.pathname]}
        onClick={({ key }) => navigate(key)}
        items={[
          { key: '/', icon: <UserOutlined />, label: 'Users' },
          { key: '/products', icon: <ProductOutlined />, label: 'Products' },
          { key: '/companies', icon: <ReadOutlined />, label: 'Companies' },
        ]}
      />
    </Sider>
  );
}

export default Sidebar;
