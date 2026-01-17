import React, { useState, useEffect, useRef } from 'react';
import "../../Layout/mudole/navbar.css";
import "../../Layout/Layout.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleDown, faCamera, faCartShopping, faChevronRight, faChevronUp, faMagnifyingGlass, faMobile, faPhone, faRectangleList, faUser } from '@fortawesome/free-solid-svg-icons';


function Navbar() {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  const class1=[
  {name:"Thuốc Giảm đau - Hạ sốt",l1:1,l2:1},
  {name:"Thuốc Tiêu hóa - Dạ dày",l1:1,l2:2},
  {name:"Thuốc Bổ - Vitamin",l1:1,l2:3},
  {name:"Thuốc Bôi ngoài da và dán",l1:1,l2:4},
  {name:"Thuốc Mắt - Mũi - Họng",l1:1,l2:5},
  {name:"Thuốc Tim mạch - Huyết áp",l1:1,l2:6},
  {name:"Thuốc Rối Loạn LIPID Huyết (Mỡ máu)",l1:1,l2:7},
  {name:"Thuốc tiểu đường (Đái Tháo Đường)",l1:1,l2:8},
  {name:"Thuốc Cơ Xương Khớp",l1:1,l2:9},
  {name:"Thuốc Dị ứng",l1:1,l2:10},
  {name:"Thuốc Kháng sinh - Kháng nấm (Rx)",l1:1,l2:11},
  {name:"Thuốc Miếng dán cao xao - Dầu gió",l1:1,l2:12},
  {name:"Chăm sóc da mặt",l1:2,l2:1},
  {name:"Chăm sóc cơ thể",l1:2,l2:1},
  {name:"Chăm sóc làn da",l1:2,l2:1},
  {name:"Dụng cụ y thế",l1:3,l2:1},
  {name:"Dụng cụ theo dõi",l1:3,l2:1},
  {name:"Dụng cụ sơ cứu",l1:3,l2:1},
  {name:"Khẩu trang",l1:3,l2:1},


]
  const isScreen = windowWidth > 768;
  const content = isScreen ? <Desktop class1={class1}/> : <Mobile />;

  return (
    <body>
      {content}
    </body>
  );
};

const Desktop = ({class1  }) => {
   const [openItemId, setOpenItemId] = useState(null);
   const handleItemClick = (itemId) => {
    setOpenItemId(prevId => (prevId === itemId ? null : itemId));
   
  };
  return (
    <body class='Desktop'>
        <div class='Navbar'>
          <div class='Navbar-top'>
            <div class='Navbar-top1'>
              <img src='/imges/logo.png' alt=''></img>
            </div>
            <div class='Navbar-top2'>
              <div class='search'>
                <span>
                  <input></input>
                  <FontAwesomeIcon icon={faMagnifyingGlass} size="xl" style={{color: "#74C0FC",marginRight:"15px"}} />
                  <FontAwesomeIcon icon={faCamera} size="xl" style={{color: "#74C0FC",}} />
                </span>
              </div>
              <div>
                
              </div>
            </div>
            <div class='Navbar-top3'>
              <div>
                <p style={{textAlign:"center", margin:"10px"}}><FontAwesomeIcon icon={faPhone} /> Tư vấn ngay: 0909471800 </p>
              </div>
              <div style={{display:"flex"}}>
                <button style={{margin:"15px 20px auto auto"}}>Đăng nhập</button>
                <button style={{margin:"15px auto auto 20px"}}>Giỏ hàng</button>
              </div>
              
            </div>
          </div>
          <div class='Navbar-under'>
            <div class='content' onClick={() => handleItemClick(1)}>
              <span>Thuốc</span>
            </div>
            <div class='content' onClick={() => handleItemClick(2)}>
              <span>Dược mỹ phẩm </span>
            </div>
            <div class='content'>
              <span>Chăm sóc cá nhân</span>
            </div>
            <div class='content'onClick={() => handleItemClick(3)}>
              <span>Thiết bị y tế </span>
            </div>
            <div class='content'>
              <span>Thực phẩn chức năng </span>
            </div>
            <div class='content'>
              <span>Bệnh & Góc sức khỏe </span>
            </div>
            <div class='content'>
              <span>Thông tin nhà thuốc</span>
            </div>
          </div>
          <div class='content-table'style={{display: openItemId == null ? "none":""}}>
            <div class="list-container" style={{display: openItemId === 1 ? "flex":"none"}}>
              <ul class="vertical-list">
                {class1.filter(class1 =>  class1.l1 === 1).map((item) => (
                 <>  
                  <li class='list-nd'>{item.name}</li>
                  <li class='list-dg'></li>
                </>
                ))} 
              </ul>
              <div class="vertical-product">
                <h3>Thuốc kê đơn</h3>
                  {/* {class1.map((item) => (
                    <p>{item.name}</p>
                  ))} */}
              </div>
            </div>
            <div class="list-container" style={{display: openItemId === 2 ? "flex":"none"}}>
              <ul class="vertical-list">
                {class1.filter(class1 =>  class1.l1 === 2).map((item) => (
                 <>  
                  <li class='list-nd'>{item.name}</li>
                  <li class='list-dg'></li>
                </>
                ))} 
              </ul>
              <div class="vertical-product">
                <h3>Thuốc kê đơn</h3>
                  {/* {class1.map((item) => (
                    <p>{item.name}</p>
                  ))} */}
              </div>
            </div>
            <div class="list-container" style={{display: openItemId === 3 ? "flex":"none"}}>
              <ul class="vertical-list">
                {class1.filter(class1 =>  class1.l1 === 3).map((item) => (
                 <>  
                  <li class='list-nd'>{item.name}</li>
                  <li class='list-dg'></li>
                </>
                ))} 
              </ul>
              <div class="vertical-product">
                <h3>Thuốc kê đơn</h3>
                  {/* {class1.map((item) => (
                    <p>{item.name}</p>
                  ))} */}
              </div>
            </div>
          </div>
        </div>
    </body>
  );
};
const Mobile = () => {
  return (
    <body>
       
    </body>
  );
};
export default Navbar;
