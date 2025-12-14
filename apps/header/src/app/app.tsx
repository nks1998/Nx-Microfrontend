import { Layout, Typography } from 'antd';

const { Header } = Layout;
const { Title } = Typography;

export function App() {
  return (
    <Header
      style={{
        height: 64,
        background: '#001529',
        display: 'flex',
        alignItems: 'center',
        padding: '0 24px',
      }}
    >
      <Title level={2} style={{ color: '#fff', margin: 0, padding: "30px 16px" }}>
        Admin Dashboard
      </Title>
    </Header>
  );
}

export default App;
