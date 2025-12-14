import * as React from 'react';
import { Route, Routes } from 'react-router-dom';
import { ConfigProvider, Layout } from 'antd';
import { Content } from 'antd/es/layout/layout';

const Companies = React.lazy(() => import('companies/Module'));
const Products = React.lazy(() => import('products/Module'));
const Header = React.lazy(() => import('header/Module'));
const Main = React.lazy(() => import('main/Module'));
const Sidebar = React.lazy(() => import('sidebar/Module'));

export function App() {
  return (
    <ConfigProvider
      getPopupContainer={() => document.getElementById('root') as HTMLElement}
    >
      <React.Suspense fallback={<div>Loading...</div>}>
        <Layout style={{ minHeight: '100vh' }} hasSider>
          <React.Suspense fallback={null}>
            <Sidebar />
          </React.Suspense>

          <Layout>
            <React.Suspense fallback={null}>
              <Header />
            </React.Suspense>

            <Content style={{ padding: '16px 16px 0 16px' }}>
              <React.Suspense fallback={<div>Loading...</div>}>
                <Routes>
                  <Route path="/" element={<Main />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/companies" element={<Companies />} />
                </Routes>
              </React.Suspense>
            </Content>
          </Layout>
        </Layout>
      </React.Suspense>
    </ConfigProvider>
  );
}

export default App;
