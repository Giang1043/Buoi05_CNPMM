import React, { useContext, useState } from 'react';
import { UserOutlined, HomeOutlined, SettingOutlined } from '@ant-design/icons';
import { Menu } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/auth.context';

const Header = () => {
  const navigate = useNavigate();
  const { auth, setAuth } = useContext(AuthContext);
  console.log(">>> check auth: ", auth)
  const items = [
    {
      label: <Link to={"/"}>Trang chủ</Link>,
      key: 'home',
      icon: <HomeOutlined />,
    },
    {
      label: <Link to={"/products"}>Sản phẩm</Link>,
      key: 'products',
      icon: <HomeOutlined />,
    },
    ...(auth.isAuthenticated ? [
      {
        label: <Link to={"/user"}>Hồ sơ người dùng</Link>,
        key: 'user',
        icon: <UserOutlined />,
      }
    ] : []),

    {
      label: `${auth?.user?.email ?? "Khách"}`,
      key: 'SubMenu',
      icon: <SettingOutlined />,
      children: [
        ...(auth.isAuthenticated ? [
          {
            label: <span onClick={() => {
              localStorage.clear("access_token");
              setAuth({
                isAuthenticated: false,
                user: { email: '', name: '' }
              });
              navigate("/");
            }}>Đăng xuất</span>,
            key: 'logout',
          }
        ] : [
          {
            label: <Link to={"/login"}>Đăng nhập</Link>,
            key: 'login',
          }
        ]),
      ],
    },
  ];

  const [current, setCurrent] = useState('mail');
  const onClick = (e) => {
    console.log('click ', e);
    setCurrent(e.key);
  };

  return <Menu onClick={onClick} selectedKeys={[current]} mode="horizontal" items={items} />;
};

export default Header;
