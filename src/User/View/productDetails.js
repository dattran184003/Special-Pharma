import React, { useState, useEffect, useRef } from 'react';
import "../Layout/Layout.css";
import "../Layout/productDetails.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleDown, faAnglesDown, faAnglesUp, faBasketShopping, faBoxesStacked, faCartShopping, faChevronDown, faChevronLeft, faChevronRight, faChevronUp, faDolly, faFileImage, faMinus, faPlus, faStar, faTriangleExclamation, faTruckFast } from '@fortawesome/free-solid-svg-icons';
import Navbar from './mudole/navbar';
import { useParams } from 'react-router-dom';
import Product from './product';
import { faThumbsUp } from '@fortawesome/free-solid-svg-icons/faThumbsUp';
import Foot from './foot';

function ProductDetails() {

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
const img =[
  {id:1,item1:"11.jfif",item2:"12.jfif",item3:"13.jfif",item4:"14.jfif",item5:"15.jfif",},
  {id:2,item1:"21.jfif",item2:"22.jfif",item3:"23.jfif",item4:"24.jfif",item5:"25.jfif",},
  {id:3,item1:"31.jfif",item2:"32.jfif",item3:"33.jfif",item4:"34.jfif",item5:"35.jfif",},
  {id:4,item1:"41.jfif",item2:"42.jfif",item3:"43.jfif",item4:"44.jfif",item5:"45.jfif",},
  {id:5,item1:"51.jfif",item2:"52.jfif",item3:"53.jfif",item4:"54.jfif",item5:"55.jfif",},
  {id:6,item1:"61.webp",item2:"62.webp",item3:"63.webp",item4:"64.webp",item5:"65.webp",},
  {id:7,item1:"71.jfif",item2:"72.jfif",item3:"73.jfif",item4:"74.jfif",item5:"75.jfif",},
  {id:8,item1:"81.jfif",item2:"82.jfif",item3:"83.jfif",item4:"84.jfif",item5:"85.jfif",},
  {id:9,item1:"91.jfif",item2:"92.jfif",item3:"93.jfif",item4:"94.jfif",item5:"95.jfif",},
  {id:10,item1:"101.jpg",item2:"",item3:"",item4:"",item5:"",},
  {id:11,item1:"111.jfif",item2:"11.jfif",item3:"113.jfif",item4:"114.jfif",item5:"115.jfif",},
  {id:12,item1:"121.jfif",item2:"122.jfif",item3:"123.jfif",item4:"124.jfif",item5:"125.jfif",},
];
const unit =[
  {id:1,product:1,unit:"Hộp",price:234000,note:"Hộp 15 vỉ"},
  {id:2,product:1,unit:"Vỉ",price:15600,note:"Vỉ 12 viên"},
  {id:3,product:2,unit:"Hộp",price:51990,note:"Hộp 4 vỉ"},
  {id:4,product:2,unit:"Vỉ",price:12998,note:"Vỉ 4 viên"},
  {id:5,product:3,unit:"Hộp",price:47000,note:"Hộp 20 gói"},
  {id:6,product:3,unit:"Gói",price:1958,note:"Hộp 20 gói"},
  {id:7,product:4,unit:"Hộp",price:194000,note:"Hộp 5 vỉ"},
  {id:8,product:4,unit:"Vỉ",price:38800,note:"Vỉ 10 viên"},
  {id:9,product:5,unit:"Hộp",price:112500,note:"Hộp 25 vỉ"},
  {id:10,product:5,unit:"Gói",price:4500,note:"Vỉ 4 gói"},
  {id:11,product:6,unit:"",price:0,note:"Hộp 10 vỉ x 4 viên"},
  {id:12,product:7,unit:"",price:0,note:"Hộp 3 vỉ x 10 viên"},
  {id:13,product:8,unit:"",price:0,note:"Hộp 2 vỉ x 10 viên"},
  {id:14,product:9,unit:"",price:0,note:"Hộp 5 vỉ x 10 viên"},
  {id:15,product:10,unit:"",price:0,note:"Hộp 4 vỉ x 10 viên"},
  {id:16,product:11,unit:"Hộp ",price:240000,note:"Hộp 24 gói"},
  {id:17,product:11,unit:"Gói",price:10000,note:"Gói x 10ml"},
  {id:18,product:12,unit:"Hộp ",price:126000,note:"Hộp 20 gói"},
  {id:19,product:12,unit:"Gói",price:6300,note:"Gói x 15ml"},
];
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
  {name:"Chăm sóc da mặt",l1:2,l2:13},
  {name:"Chăm sóc cơ thể",l1:2,l2:14},
  {name:"Chăm sóc làn da",l1:2,l2:15},
  {name:"Dụng cụ y thế",l1:3,l2:16},
  {name:"Dụng cụ theo dõi",l1:3,l2:17},
  {name:"Dụng cụ sơ cứu",l1:3,l2:18},
  {name:"Khẩu trang",l1:3,l2:19},
];
  const products = [
    //Thuốc Giảm đau - Hạ sốt (1)
    {id:1,img:"1",name:"Panadol Extra (Hộp đỏ)",ingredient:"Paracetamol 500mg, Caffeine 65mg.",uses:"Điều trị các cơn đau từ nhẹ đến vừa (đau đầu, đau nửa đầu, đau răng, đau bụng kinh, đau cơ) và hạ sốt. Caffeine giúp tăng cường hiệu quả giảm đau của Paracetamol.",use:"Người lớn và trẻ em trên 12 tuổi: Uống 1-2 viên mỗi 4-6 giờ nếu cần. Không uống quá 8 viên/ngày.",sideEffects:"Có thể gây mất ngủ, bồn chồn (do Caffeine), nổi mẩn da (hiếm gặp). Dùng quá liều gây hại gan nghiêm trọng.",note:"Không dùng chung với các thuốc khác chứa Paracetamol. Tránh uống trà, cà phê khi dùng thuốc.",preserve:"Nơi khô ráo, dưới 30⁰C.", class1:1,class2:1,units:"",structure:"",principle:"",t:1},
    {id:2,img:"2",name:"Efferalgan 500mg (Viên sủi)",ingredient:"Paracetamol 500mg.",uses:"Hạ sốt nhanh và giảm các cơn đau thông thường (đau đầu, đau răng, đau nhức cơ). Dạng sủi giúp thuốc hấp thu nhanh.",use:"Hòa tan hoàn toàn viên sủi vào một cốc nước. Người lớn: 1-2 viên/lần, cách nhau ít nhất 4 giờ. Tối đa 4g/ngày.",sideEffects:"Hiếm gặp (phát ban, dị ứng). Dùng liều cao kéo dài gây tổn thương gan.",note:"Thuốc có chứa nhiều muối (Natri), người bệnh cao huyết áp hoặc đang ăn kiêng muối cần thận trọng.",preserve:"Đậy kín nắp ống ngay sau khi lấy thuốc, để nơi khô ráo, tránh ẩm.", class1:1,class2:1,units:"",structure:"",principle:"",t:1},
    {id:3,img:"3",name:"Hapacol 250 (Dạng gói sủi bọt - Cho trẻ em)",ingredient:"Paracetamol 250mg.",uses:"Hạ sốt, giảm đau cho trẻ em trong các trường hợp: cảm cúm, sốt xuất huyết, mọc răng, sau tiêm chủng.",use:"Hòa tan gói thuốc vào nước. Liều dùng dựa theo cân nặng (thường là $10-15\text{mg/kg}$ cân nặng/lần). Cách nhau 4-6 giờ/lần.",sideEffects:"Rất hiếm gặp ở liều điều trị. Có thể gây dị ứng da.",note:"Không tự ý dùng thuốc giảm đau quá 5 ngày cho trẻ nếu không có chỉ định bác sĩ.",preserve:"Nơi thoáng mát, tránh ánh sáng trực tiếp.", class1:1,class2:1,units:"",structure:"",principle:"",t:1},
    {id:4,img:"4",name:"Gofen 400 (Viên nang mềm)",ingredient:"Ibuprofen 400mg (Nhóm NSAID).",uses:"Giảm đau, kháng viêm mạnh hơn Paracetamol (đau răng, đau bụng kinh dữ dội, đau xương khớp). Hạ sốt.",use:"Người lớn và trẻ trên 12 tuổi: Uống 1 viên mỗi 4-6 giờ khi đau. Phải uống sau khi ăn no để tránh hại dạ dày.",sideEffects:"Đau dạ dày, buồn nôn, ợ nóng. Dùng lâu dài có thể gây loét dạ dày.",note:"Không dùng cho người bị loét dạ dày tá tràng, người bị hen suyễn mẫn cảm với Aspirin, phụ nữ mang thai 3 tháng cuối.",preserve:"Nơi khô ráo, dưới 30⁰C.", class1:1,class2:1,units:"",structure:"",principle:"",t:1},
    {id:5,img:"5",name:"Tiffy Dey (Vỉ màu xanh lá)",ingredient:"Paracetamol 500mg, Chlorpheniramine 2mg, Phenylephrine 10mg.",uses:"Điều trị các triệu chứng cảm cúm: Sốt, đau đầu, sổ mũi, nghẹt mũi.",use:"Người lớn: Uống 1-2 viên/lần, ngày 2-3 lần.",sideEffects:"Gây buồn ngủ (do Chlorpheniramine), khô miệng, bí tiểu (ở người cao tuổi).",note:"Thuốc gây buồn ngủ, không nên lái xe hoặc vận hành máy móc sau khi uống.",preserve:"Nơi khô ráo, tránh ẩm.", class1:1,class2:1,units:"",structure:"",principle:"",t:1},
    {id:6,img:"6",name:"Effe-Paralgan Codeine",ingredient:"Paracetamol, Codeine.",uses:"Giảm đau vừa đến nặng, ho khan.",use:"Theo chỉ định của bác sĩ.",sideEffects:"Buồn ngủ, chóng mặt, táo bón.",note:"Nguy cơ phụ thuộc thuốc (nghiện), không dùng cho trẻ em dưới 12 tuổi và phụ nữ cho con bú (nếu chuyển hóa Codeine cực nhanh).",preserve:"Nơi khô ráo.", class1:1,class2:2,units:"",structure:"",principle:"",t:1},
    {id:7,img:"7",name:"Celebrex",ingredient:"Celecoxib 200mg.",uses:"Giảm đau, kháng viêm trong thoái hóa khớp, viêm khớp (NSAID chọn lọc COX-2).",use:"Theo chỉ định của bác sĩ.",sideEffects:"",note:"Chống chỉ định với người dị ứng với thuốc Sulfonamide. Người có bệnh tim mạch cần thận trọng.",preserve:"Nơi khô ráo.", class1:1,class2:2,units:"",structure:"",principle:"",t:1},
    {id:8,img:"8",name:"Mobic",ingredient:"Meloxicam 7.5mg/15mg.",uses:"Kháng viêm, giảm đau trong thoái hóa khớp, viêm khớp dạng thấp.",use:"Theo chỉ định của bác sĩ.",sideEffects:"",note:"Thận trọng với người có tiền sử loét dạ dày, cần theo dõi chặt chẽ.",preserve:"Nơi khô ráo.", class1:1,class2:2,units:"",structure:"",principle:"",t:1},
    {id:9,img:"9",name:"Voltaren (Diclofenac uống)",ingredient:"Diclofenac (NSAID).",uses:"Giảm đau và kháng viêm mạnh trong bệnh xương khớp, sau phẫu thuật.",use:"Theo chỉ định của bác sĩ.",sideEffects:"",note:"Dùng liều thấp nhất có hiệu quả, nguy cơ tim mạch (nhồi máu cơ tim, đột quỵ) và tiêu hóa cao hơn so với Paracetamol.",preserve:"Nơi khô ráo.", class1:1,class2:2,units:"",structure:"",principle:"",t:1},
    {id:10,img:"10",name:"Tramadol",ingredient:"Tramadol.",uses:"Giảm đau trung ương (giảm đau vừa và nặng).",use:"Theo chỉ định của bác sĩ.",sideEffects:"",note:"Nguy cơ gây nghiện, buồn ngủ, co giật. Bắt buộc phải có đơn bác sĩ.",preserve:"Nơi khô ráo.", class1:1,class2:2,units:"",structure:"",principle:"",t:1},
    //Thuốc Tiêu hóa - Dạ dày
    {id:11,img:"11",name:"Gaviscon (Dạng gói hỗn dịch)",ingredient:"Natri alginate, Natri bicarbonate, Calci carbonate.",uses:"Điều trị trào ngược dạ dày thực quản (GERD). Thuốc tạo lớp màng chắn ngăn axit trào ngược lên thực quản, giảm nhanh ợ nóng, ợ chua.",use:"Người lớn và trẻ >12 tuổi: 1-2 gói/lần. Uống sau bữa ăn và trước khi đi ngủ.",sideEffects:"Rất hiếm, có thể gây đầy hơi nhẹ.",note:"Nếu triệu chứng không giảm sau 7 ngày cần đi khám. Thận trọng với người cần kiêng muối.",preserve:"Không để trong tủ lạnh, giữ ở nhiệt độ phòng.", class1:1,class2:1,units:"",structure:"",principle:"",t:2},
    {id:12,img:"12",name:"Yumangel (Thuốc dạ dày chữ Y)",ingredient:"Almagate 1g.",uses:"Trung hòa axit dịch vị. Giảm các triệu chứng: đau dạ dày, ợ chua, buồn nôn, trào ngược.",use:"Người lớn: 1 gói/lần, ngày uống 4 lần. Uống sau khi ăn 1-2 giờ và trước khi đi ngủ.",sideEffects:"Có thể gây táo bón hoặc tiêu chảy nhẹ.",note:"Dùng cách xa các thuốc khác (đặc biệt là Tetracyclin) khoảng 2 giờ để tránh tương tác thuốc.",preserve:"Nơi khô ráo.", class1:1,class2:1,units:"",structure:"",principle:"",t:2},
    {id:13,img:"13",name:"Smecta (Dạng bột pha)",ingredient:"Diosmectite 3g.",uses:"Điều trị tiêu chảy cấp và mạn tính. Bảo vệ niêm mạc ruột.",use:"Hòa bột với khoảng 50ml nước. Người lớn: Trung bình 3 gói/ngày. Tiêu chảy cấp có thể tăng liều gấp đôi khởi đầu",sideEffects:"Có thể gây táo bón (nếu dùng quá liều hoặc dùng kéo dài).",note:"Trong tiêu chảy cấp, phải kết hợp bổ sung nước và điện giải (Oresol), đặc biệt ở trẻ em.",preserve:"Nơi khô ráo.", class1:1,class2:1,units:"",structure:"",principle:"",t:2},
    {id:14,img:"14",name:"Phosphalugel (Thuốc sữa gói vàng)",ingredient:"Aluminium phosphate 20%.",uses:"Kháng axit dạ dày, làm dịu cơn đau bỏng rát và khó chịu do viêm loét dạ dày, thoát vị khe thực quản.",use:"Người lớn: 1-2 gói/lần, ngày 2-3 lần. Uống khi xuất hiện cơn đau hoặc theo hướng dẫn cụ thể của từng bệnh lý.",sideEffects:"Thường gặp nhất là táo bón (do chứa nhôm).",note:"Nên uống nhiều nước khi dùng thuốc để hạn chế táo bón.",preserve:"Nhiệt độ phòng.", class1:1,class2:1,units:"",structure:"",principle:"",t:2},
    {id:15,img:"15",name:"Berberin (Các dòng nội địa như Berberin Mộc Hương)",ingredient:"Berberin clorid (chiết xuất từ cây Vàng đắng).",uses:"Trị tiêu chảy, lỵ trực khuẩn, viêm ruột, đau bụng đi ngoài. Đây là thuốc kháng sinh thực vật an toàn.",use:"Tùy theo hàm lượng viên (thường 10mg hoặc 50mg). Người lớn thường uống 12-15 viên (loại 10mg) chia 2 lần/ngày. (Cần xem kỹ hướng dẫn trên lọ cụ thể).",sideEffects:"Hiếm gặp, có thể gây buồn nôn nhẹ.",note:"Chống chỉ định tuyệt đối cho phụ nữ mang thai (vì gây kích thích co bóp tử cung).",preserve:"Nơi khô, tránh ánh sáng.", class1:1,class2:1,units:"",structure:"",principle:"",t:2},
    {id:16,img:"16",name:"Omeprazole 20mg",ingredient:"Omeprazole (PPI).",uses:"Điều trị loét dạ dày tá tràng, trào ngược dạ dày thực quản (GERD), hội chứng Zollinger-Ellison.",use:"",sideEffects:"",note:"Dùng lâu dài có nguy cơ loãng xương, thiếu Magie, nhiễm trùng ruột. Cần có chỉ định và theo dõi của bác sĩ.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:2},
    {id:17,img:"17",name:"Esomeprazole 40mg",ingredient:"Esomeprazole (PPI thế hệ mới).",uses:"Ức chế tiết axit mạnh, điều trị viêm loét, trào ngược nặng.",use:"",sideEffects:"",note:"Liều cao thường dùng trong thời gian giới hạn.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:2},
    {id:18,img:"18",name:"Domperidone",ingredient:"Domperidone.",uses:"Chống nôn, tăng nhu động dạ dày, giảm đầy bụng khó tiêu.",use:"",sideEffects:"",note:"Nguy cơ rối loạn nhịp tim (hiếm), cần thận trọng với người có bệnh tim mạch.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:2},
    {id:19,img:"19",name:"Cisapride",ingredient:"Cisapride.",uses:"Điều trị các rối loạn nhu động tiêu hóa nghiêm trọng.",use:"",sideEffects:"",note:"Bị hạn chế sử dụng do nguy cơ tim mạch cao, chỉ dùng khi có chỉ định rất chặt chẽ.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:2},
    {id:20,img:"20",name:"Metoclopramide",ingredient:"Metoclopramide.",uses:"Chống nôn, thúc đẩy nhu động dạ dày ruột.",use:"",sideEffects:"",note:"Dùng liều cao hoặc kéo dài có thể gây rối loạn vận động (hội chứng ngoại tháp), cần theo dõi.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:2},
    //VITAMIN & BỒI BỔ SỨC KHỎE
    {id:21,img:"21",name:"Berocca Performance (Viên sủi cam)",ingredient:"Vitamin nhóm B, Vitamin C, Canxi, Magie, Kẽm.",uses:"Bổ sung năng lượng, giảm mệt mỏi, tăng cường sự tỉnh táo và tập trung. Tăng sức đề kháng.",use:"Hòa tan 1 viên trong ly nước. Người lớn và trẻ em trên 12 tuổi: 1 viên/ngày. Nên uống vào buổi sáng.",sideEffects:"Có thể làm nước tiểu chuyển sang màu vàng đậm (do Vitamin B2 - vô hại).",note:"Không dùng cho người bị sỏi thận (do lượng Vitamin C cao).",preserve:"Đậy chặt nắp tuýp thuốc, để nơi khô ráo dưới 30⁰C.", class1:1,class2:1,units:"",structure:"",principle:"",t:3},
    {id:22,img:"22",name:"Enervon C (Lọ thủy tinh)",ingredient:"Vitamin C 500mg, Vitamin B-Complex.",uses:"Tăng cường sức đề kháng, phòng ngừa cảm cúm, hỗ trợ hồi phục sức khỏe sau bệnh.",use:"Uống 1 viên mỗi ngày. Uống trong hoặc sau bữa ăn.",sideEffects:"Dùng liều cao kéo dài có thể gây loét dạ dày hoặc sỏi thận.",note:"Tránh uống vào buổi tối vì Vitamin C liều cao có thể gây khó ngủ hoặc kích thích thần kinh.",preserve:"Nơi khô ráo, tránh ánh sáng.", class1:1,class2:1,units:"",structure:"",principle:"",t:3},
    {id:23,img:"23",name:"Enat 400 (Vitamin E thiên nhiên)",ingredient:"Vitamin E 400 IU",uses:"Chống oxy hóa, làm đẹp da, giữ ẩm, ngăn ngừa lão hóa. Hỗ trợ sức khỏe sinh sản.",use:"Uống 1 viên/ngày ngay sau bữa ăn (Vitamin E tan trong dầu nên cần chất béo để hấp thụ).",sideEffects:"Rất hiếm. Dùng quá liều gây tiêu chảy, đau bụng.",note:"Phụ nữ muốn làm đẹp thường uống theo đợt (uống 1-2 tháng, nghỉ 1 thời gian) để tránh tích lũy thừa vitamin trong cơ thể.",preserve:"Nơi mát, tránh ánh nắng trực tiếp làm hỏng viên nang.", class1:1,class2:1,units:"",structure:"",principle:"",t:3},
    {id:24,img:"24",name:"Canxi Corbiere (Dạng ống thủy tinh/nhựa)",ingredient:"Calcium Glucoheptonate, Vitamin C, Vitamin PP.",uses:"Bổ sung canxi cho trẻ em còi xương, phụ nữ mang thai, người già loãng xương. Hỗ trợ phục hồi sau gãy xương.",use:"Trẻ em: 1 ống/ngày (uống vào buổi sáng). Người lớn: 1-2 ống/ngày (uống vào buổi sáng và trưa).",sideEffects:"Đầy bụng, táo bón nhẹ (ít hơn so với các loại canxi viên nén).",note:"Không uống canxi vào buổi tối để tránh nguy cơ sỏi thận.",preserve:"Tránh ánh sáng.", class1:1,class2:1,units:"",structure:"",principle:"",t:3},
    {id:25,img:"25",name:"Hoạt huyết dưỡng não Cebraton Traphaco",ingredient:"Cao Đinh lăng, Cao Bạch quả (Ginkgo Biloba).",uses:"Tăng cường tuần hoàn não, giảm đau đầu, chóng mặt, hoa mắt, suy giảm trí nhớ, rối loạn tiền đình.",use:"Người lớn: Uống 1-2 viên/lần, ngày 2 lần.",sideEffects:"Có thể gây rối loạn tiêu hóa nhẹ.",note:"Chống chỉ định cho người đang chảy máu, phụ nữ có thai, người chuẩn bị phẫu thuật (do thuốc làm loãng máu).",preserve:"Nơi khô ráo.", class1:1,class2:1,units:"",structure:"",principle:"",t:3},
    {id:26,img:"26",name:"Vitamin D liều cao Calcifediol",ingredient:"Dạng Vitamin D hoạt tính mạnh.",uses:"Điều trị suy tuyến cận giáp, loạn dưỡng xương thận, còi xương đề kháng Vitamin D.",use:"",sideEffects:"",note:"Nguy cơ tăng Canxi máu, cần theo dõi nồng độ trong máu.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:3},
    {id:27,img:"27",name:"Sắt tiêm tĩnh mạch Venofer",ingredient:"Complex Sắt III Hydroxide Sucrose.",uses:"Điều trị thiếu máu do thiếu sắt nặng (không đáp ứng với thuốc uống).",use:"",sideEffects:"",note:"Phải tiêm tại cơ sở y tế vì nguy cơ sốc phản vệ.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:3},
    {id:28,img:"28",name:"Vitamin K tiêm",ingredient:"Phytomenadione.",uses:"Điều trị hoặc dự phòng chảy máu do thiếu Vitamin K, bệnh gan.",use:"",sideEffects:"",note:"Dùng trong bệnh viện cho các trường hợp cấp cứu hoặc chuẩn bị phẫu thuật.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:3},
    {id:29,img:"29",name:"Cyanocobalamin liều cao (B12 tiêm)",ingredient:"Vitamin B12.",uses:"Điều trị thiếu máu ác tính, bệnh thần kinh do thiếu B12.",use:"",sideEffects:"",note:"Thường tiêm bắp, phải theo dõi liều lượng.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:3},
    {id:30,img:"30",name:"Acid Folic liều cao",ingredient:"Acid Folic 5mg.",uses:"Điều trị thiếu máu hồng cầu to do thiếu Folate.",use:"",sideEffects:"",note:"Liều cao được coi là ETC, thường dùng theo liệu trình.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:3},
    //THUỐC BÔI NGOÀI DA & DÁN
    {id:31,img:"31",name:"Voltaren Emulgel (Tuýp gel giảm đau)",ingredient:"Diclofenac diethylamine (NSAID).",uses:"Bôi giảm đau, kháng viêm tại chỗ trong các trường hợp: viêm gân, bong gân, đau lưng, đau khớp, chấn thương thể thao.",use:"Bôi một lượng gel nhỏ vào vùng đau, xoa nhẹ nhàng 3-4 lần/ngày.",sideEffects:"Có thể gây kích ứng da, ngứa hoặc đỏ da tại chỗ bôi.",note:"Không bôi lên vết thương hở, vùng da bị trầy xước hoặc mắt.",preserve:"dưới 30⁰C.", class1:1,class2:1,units:"",structure:"",principle:"",t:4},
    {id:32,img:"32",name:"Dermatix Ultra (Gel trị sẹo)",ingredient:"Cyclic, Polymeric siloxanes, Vitamin C ester.",uses:"Làm mờ sẹo lồi, sẹo phì đại, sẹo do phẫu thuật, chấn thương hoặc bỏng. Giúp làm phẳng, mềm và sáng màu sẹo.",use:"Bôi một lượng rất mỏng lên vết sẹo đã lành (đã khô mày). Ngày 2 lần.",sideEffects:"Ít gặp, có thể gây ngứa nhẹ.",note:"Chỉ bôi lên vết thương đã lành hoàn toàn. Hiệu quả tốt nhất với sẹo mới (dưới 2 năm).",preserve:"dưới 25⁰C.", class1:1,class2:1,units:"",structure:"",principle:"",t:4},
    {id:33,img:"33",name:"Bepanthen Balm (Kem hăm)",ingredient:"Dexpanthenol (Tiền chất Vitamin B5), Lanolin.",uses:"Phòng và trị hăm tã ở trẻ sơ sinh. Chăm sóc đầu ti bị nứt cổ gà ở mẹ cho con bú. Dưỡng ẩm da khô nứt nẻ.",use:"Bôi sau mỗi lần thay tã cho bé hoặc bôi lên vùng da khô nứt ngày 2-3 lần.",sideEffects:"Rất an toàn, hiếm khi gây kích ứng.",note:"Nếu dùng cho nứt cổ gà, cần lau sạch kem trước khi cho bé bú.",preserve:"dưới 25⁰C.", class1:1,class2:1,units:"",structure:"",principle:"",t:4},
    {id:34,img:"34",name:"Salonpas (Cao dán)",ingredient:"Methyl Salicylate, l-Menthol.",uses:"Giảm đau, kháng viêm trong các cơn đau cơ, đau cổ, đau lưng, bầm tím, bong gân.",use:"Dán lên vùng đau. Gỡ bỏ sau 8 giờ.",sideEffects:"Có thể gây nóng rát, mẩn đỏ tại chỗ dán nếu da nhạy cảm.",note:"Không dán lên vết thương hở, vùng da trầy xước hay niêm mạc mắt.",preserve:"Gấp kín miệng bao sau khi mở.", class1:1,class2:1,units:"",structure:"",principle:"",t:4},
    {id:35,img:"35",name:"Thuốc sát trùng ngoài da Povidone Iodine 10%",ingredient:"Povidone Iodine.",uses:"Sát trùng vết thương nhỏ, trầy xước, da trước khi tiêm.",use:"",sideEffects:"",note:"Thận trọng với người dị ứng Iodine, không dùng cho vết thương sâu.",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:4},
    {id:36,img:"36",name:"Silkron (Kem 7 màu)",ingredient:"Betamethasone (Corticoid), Clotrimazole (Kháng nấm), Gentamicin (Kháng sinh).",uses:"Điều trị viêm da có nhiễm trùng hoặc nấm, hăm da, nấm da, chàm (eczema).",use:"Thoa một lớp mỏng lên vùng da bị bệnh, ngày 2 lần (sáng - tối).",sideEffects:"Dùng lâu dài có thể gây teo da, rạn da (do chứa Corticoid).",note:"Không dùng quá 2 tuần liên tục. Không bôi diện rộng. Không dùng cho vết thương hở.",preserve:"Nơi mát.", class1:1,class2:2,units:"",structure:"",principle:"",t:4},
    {id:37,img:"37",name:"Fucidin Cream/Ointment",ingredient:"Fusidic Acid (Kháng sinh).",uses:"Điều trị nhiễm khuẩn da do tụ cầu khuẩn và liên cầu khuẩn.",use:"",sideEffects:"",note:"Chỉ dùng khi có bằng chứng nhiễm khuẩn hoặc nguy cơ cao, để tránh kháng thuốc.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:4},
    {id:38,img:"38",name:"Dermovate (Clobetasol Propionate)",ingredient:"Clobetasol Propionate (Corticoid cực mạnh).",uses:"Điều trị các bệnh ngoài da kháng trị (vẩy nến, chàm).",use:"",sideEffects:"",note:"Dùng trên diện rộng hoặc thời gian dài gây hấp thu toàn thân và tác dụng phụ nặng.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:4},
    {id:39,img:"39",name:"Ketoconazole Cream",ingredient:"Ketoconazole (Kháng nấm).",uses:"Điều trị nấm da, lang ben, nấm Candida ngoài da.",use:"",sideEffects:"",note:"Với nấm da diện rộng hoặc dai dẳng cần có chỉ định của bác sĩ.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:4},
    {id:40,img:"40",name:"Tacrolimus Ointment",ingredient:"Tacrolimus (Thuốc điều hòa miễn dịch tại chỗ).",uses:"Điều trị chàm (viêm da cơ địa) nặng, không đáp ứng với Corticoid.",use:"",sideEffects:"",note:"Cần giám sát chặt chẽ khi sử dụng do cơ chế tác dụng phức tạp.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:4},
    //5
    {id:41,img:"41",name:"V.Rohto Vitamin (Thuốc nhỏ mắt)",ingredient:"Potassium L-Aspartate, Vitamin B6, Sodium Chondroitin Sulfate, Vitamin E.",uses:"Hỗ trợ cải thiện tình trạng mỏi mắt, mờ mắt, ngứa mắt, phòng ngừa các bệnh về mắt (sau khi bơi hoặc do bụi).",use:"Nhỏ 2-3 giọt/mắt, ngày 5-6 lần.",sideEffects:"Có thể gây cảm giác châm chích nhẹ thoáng qua.",note:"Không để đầu lọ chạm vào mắt hay mí mắt để tránh nhiễm khuẩn.",preserve:"Vặn chặt nắp, để nơi mát.", class1:1,class2:1,units:"",structure:"",principle:"",t:5},
    {id:41,img:"42",name:"Systane Ultra (Nước mắt nhân tạo)",ingredient:"Polyethylene Glycol, Propylene Glycol.",uses:"Giảm tạm thời các triệu chứng rát và kích ứng do khô mắt (đặc biệt tốt cho dân văn phòng, người dùng máy tính nhiều, người mới mổ mắt).",use:"Nhỏ 1-2 giọt vào mắt bị bệnh tùy theo nhu cầu.",sideEffects:"Mờ mắt tạm thời ngay sau khi nhỏ (do dung dịch có độ nhớt).",note:"Nếu dùng cùng các thuốc nhỏ mắt khác, nên nhỏ cách nhau 10-15 phút.",preserve:"Vặn chặt nắp, để nơi mát.", class1:1,class2:1,units:"",structure:"",principle:"",t:5},
    {id:41,img:"43",name:"Otrivin 0.1% (Xịt mũi/Nhỏ mũi)",ingredient:"Xylometazoline hydrochloride.",uses:"Giảm nghẹt mũi nhanh chóng do cảm lạnh, viêm mũi dị ứng, viêm xoang.",use:"Người lớn: Xịt/nhỏ 1-2 giọt vào mỗi bên mũi, ngày 2-3 lần.",sideEffects:"Khô niêm mạc mũi, nóng rát mũi.",note:"Không dùng quá 7 ngày liên tục. Dùng lâu dài sẽ gây 'nghiện thuốc' (tình trạng sung huyết mũi tái phát nặng hơn khi ngưng thuốc).",preserve:"Nơi khô ráo.", class1:1,class2:1,units:"",structure:"",principle:"",t:5},
    {id:41,img:"44",name:"Xisat (Nước biển sâu xịt mũi)",ingredient:"Nước biển sâu thiên nhiên (giàu khoáng chất Cu, Zn...).",uses:"Vệ sinh mũi hàng ngày, loại bỏ gỉ mũi, bụi bẩn, làm thông thoáng đường thở, hỗ trợ điều trị viêm mũi xoang.",use:"Xịt 3-4 lần mỗi ngày vào 2 bên mũi. Dùng được lâu dài.",sideEffects:"Không có.",note:"Chọn đúng loại (Xisat xanh dương cho người lớn, Xisat hồng cho trẻ em).",preserve:"Nhiệt độ phòng.", class1:1,class2:1,units:"",structure:"",principle:"",t:5},
    {id:41,img:"45",name:"Prospan (Siro ho con ếch)",ingredient:"Cao khô lá thường xuân.",uses:"Trị ho, làm loãng đờm, giảm co thắt phế quản. Dùng cho cả người lớn và trẻ em.",use:"Có cốc đong kèm theo. Liều lượng tùy độ tuổi ",sideEffects:"Rất hiếm, có thể gây nhuận tràng nhẹ (do thành phần sorbitol).",note:"Lắc kỹ trước khi dùng. Sử dụng được cho trẻ sơ sinh (theo chỉ định) nhưng an toàn nhất là trẻ trên 1 tuổi.",preserve:"Sau khi mở nắp nên dùng hết trong vòng 3 tháng (tùy loại chai).", class1:1,class2:1,units:"",structure:"",principle:"",t:5},
    {id:41,img:"46",name:"Alin (Nhỏ mắt)",ingredient:"Dexamethasone, Neomycin.",uses:"Kháng viêm và kháng khuẩn cho mắt.",use:"",sideEffects:"",note:"Dùng lâu dài có nguy cơ tăng nhãn áp, cần có chỉ định của bác sĩ.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:5},
    {id:41,img:"47",name:"Tobrex (Nhỏ mắt)",ingredient:"Tobramycin (Kháng sinh nhóm Aminoglycoside).",uses:"Điều trị nhiễm khuẩn mắt và mí mắt do vi khuẩn nhạy cảm.",use:"",sideEffects:"",note:"Cần tránh nhiễm bẩn đầu lọ.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:5},
    {id:41,img:"48",name:"Avamys (Xịt mũi Corticoid)",ingredient:"Fluticasone Furoate (Corticoid).",uses:"Điều trị viêm mũi dị ứng (giảm viêm, ngứa, nghẹt mũi) mạn tính.",use:"",sideEffects:"",note:"Tác dụng toàn thân thấp nhưng cần dùng theo chỉ định.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:5},
    {id:41,img:"49",name:"Alpha-chymotrypsin",ingredient:"Alpha-chymotrypsin.",uses:"Chống viêm, chống phù nề (viêm họng, chấn thương).",use:"",sideEffects:"",note:"Dùng theo đơn, thường dùng trong 5-7 ngày.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:5},
    {id:41,img:"50",name:"Doxycycline",ingredient:"Doxycycline (Kháng sinh).",uses:"Điều trị viêm xoang, viêm họng do vi khuẩn, một số bệnh mắt (viêm kết mạc).",use:"",sideEffects:"",note:"Thuốc kháng sinh, phải tuân thủ liệu trình.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:5},
    //6
    {id:51,img:"51",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:6},
    {id:52,img:"51",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:6},
    {id:53,img:"51",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:6},
    {id:54,img:"51",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:6},
    {id:55,img:"51",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:6},
    {id:56,img:"51",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:6},
    {id:57,img:"51",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:6},
    {id:58,img:"51",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:6},
    {id:59,img:"51",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:6},
    {id:60,img:"51",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:6},
    //7
    {id:61,img:"51",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:7},
    {id:62,img:"51",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:7},
    {id:63,img:"51",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:7},
    {id:64,img:"51",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:7},
    {id:65,img:"51",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:7},
    {id:66,img:"51",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:7},
    {id:67,img:"51",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:7},
    {id:68,img:"51",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:7},
    {id:69,img:"51",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:7},
    {id:70,img:"51",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:7},
  ];
const { id } = useParams();
const isScreen = windowWidth > 768;
const content = isScreen ? <Desktop id={id} img={img} unit={unit} products={products} class1={class1}/> : <Mobile />;

return (
  <body>
    {content}
  </body>
);
};
const Desktop = ({id,img,unit,products,class1}) => {
  // lỗi
  const [currentImage, setCurrentImage] = useState(null);
  const [currentImage1, setCurrentImage1] = useState(null);
  const handleThumbnailClick = (imagePath) => {
    setCurrentImage(`/imges/${imagePath}`);
    // if (currentImage1 === currentImage) {
    //   setCurrentImage(null);
    // } else {
    //   setCurrentImage1(`/imges/${imagePath}`);
    // }
  };
  //
  const [clickedunit, setClickedunit] = useState(null);
  const handleColorChange = (unit) =>{
    setClickedunit(unit);
  };
return (
    <body class='Desktop'>
            <Navbar/>
            {products.filter(products =>products.id == id).map(product =>
            <>
              <p style={{marginLeft:"35px"}}><a href='/'class="details-a">Trang chủ </a> /  {class1.filter(class1 => class1.l2 === product.t).map(class1 =><a href='/'class="details-a">{class1.name}</a>)}  / <a href='/'class="details-a"> {product.name}</a></p>
              <div class='details'>
                <div class='details-img'>
                  {img.filter(img =>  img.id == id).map(img =>
                  <>
                    <div class='item'>
                      <img src={`/imges/${img.item1}`} alt='' style={{display:currentImage == null ?"":"none"}}></img>
                      <img src={currentImage} alt="Hình ảnh đang xem" style={{display:currentImage == null ?"none":""}}/>
                    </div>
                    <div class='item-img'>
                      <img src={`/imges/${img.item2}`} alt=''onClick={() => handleThumbnailClick(img.item2)}></img>
                      <img src={`/imges/${img.item3}`} alt=''onClick={() => handleThumbnailClick(img.item3)}></img>
                      <img src={`/imges/${img.item4}`} alt=''onClick={() => handleThumbnailClick(img.item4)}></img>
                      <img src={`/imges/${img.item5}`} alt=''onClick={() => handleThumbnailClick(img.item5)}></img>
                    </div>
                    <h4 style={{margin:"20px"}}>Mẫu mã sản phẩm có thể thay đổi theo lô hàng</h4>
                  </>
                  )}
                  <div style={{display:"flex",width:"100%"}}>
                    <div style={{display:"flex",marginLeft:"10px",width:"33%"}}>
                      <FontAwesomeIcon icon={faTruckFast} style={{width:"30%",fontSize:"30px"}} />
                      <div style={{width:"70%"}}>
                        <h4 style={{margin:"0px"}}>Đổi trả trong 30 ngày</h4>
                        <p>kể từ ngày mua hàng</p>
                      </div>
                    </div>
                    <div style={{display:"flex",marginLeft:"10px",width:"33%"}}>
                      <FontAwesomeIcon icon={faBoxesStacked} style={{width:"30%",fontSize:"30px"}}/>
                      <div style={{width:"70%"}}>
                        <h4 style={{margin:"0px"}}>Miễn phí 100%</h4>
                        <p>đổi thuốc</p>
                      </div>
                    </div>
                    <div style={{display:"flex",marginLeft:"10px",width:"33%"}}>
                      <FontAwesomeIcon icon={faDolly} style={{width:"30%",fontSize:"30px"}}/>
                      <div style={{width:"70%"}}>
                        <h4 style={{margin:"0px"}}>Miễn phí vận chuyển</h4>
                        <p>theo chính sách giao hàng</p>
                      </div>
                    </div> 
                  </div>
                </div>
                <div class='details-pro'>
                  <h2>{product.name}</h2>
                  {(product.class2 === 1)?
                    <>
                      {(clickedunit == null)?
                        unit.filter(unit =>  unit.product == id).slice(0, 1).map(unit =>
                          <>
                            <h1>{unit.price.toLocaleString('vi-VN') + "đ / " + unit.unit}</h1>
                            <h2>{unit.note}</h2>
                          </>
                        )
                        :
                        unit.filter(unit =>  (unit.id === clickedunit)).map(unit =>
                          <>
                            <h1>{unit.price.toLocaleString('vi-VN') + "đ / " + unit.unit}</h1>
                            <h2>{unit.note}</h2>
                          </>
                        )
                      }
                      <div>
                        <p>Chọn đơn vị tính</p>
                          {unit.filter(unit=> unit.product == id).map(itme =>
                            <button onClick={() => handleColorChange(itme.id)}>{itme.unit}</button>
                          )}
                      </div>
                      <div>
                        <p>Chọn số lượng</p>
                        <button>-</button>
                        <p>1</p>
                        <button>+</button>
                      </div>
                      <button>Chọn mua</button>
                    </> 
                    :
                    <>
                    <p>Sản phẩm cần tư vấn từ dược sĩ.</p>
                    <div>
                        
                        <button>Tư vấn ngay</button>
                        <button>Gửi đơn thuốc</button>
                      </div>
                    </>
                  }
                  <div class="info-container">
                    <div class="info-row">
                      <p class="label">Thành phần: </p>
                      <p class="value">{product.ingredient}</p>
                    </div>
                    <div class="info-row">
                      <p class="label">Cách dùng:</p>
                      <p class="value">{product.uses}</p>
                    </div>
                    <div class="info-row">
                      <p class="label">Công dụng:</p>
                      <p class="value">{product.use}</p>
                    </div>
                    <div class="info-row">
                      <p class="label">Tác dụng phụ: </p>
                      <p class="value">{product.sideEffects}</p>
                    </div>
                    <div class="info-row">
                      <p class="label">Lưu ý: </p>
                      <p class="value">{product.note}</p>
                    </div>
                    <div class="info-row">
                      <p class="label">Bảo quản:</p>
                      <p class="value">{product.preserve}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div class='prolienquan'>
                <h2 style={{margin:"10px"}}>Sản phẩm liên quan</h2>
                <div class='prolien'>
                  {products.slice(product.id, (product.id + 4)).map(product =>
                  <div >
                    <Product key={product.id} product={product} />
                  </div>
                  )}
                </div>
                <p><FontAwesomeIcon icon={faAnglesDown} /> xem thêm</p>
              </div>
              <div class='cauhoi'>
                <h2>Câu hỏi thường gặp</h2>
                <div>
                  <p>Cần lưu ý gì trong quá trình sử dụng {product.name} ?</p>
                  <FontAwesomeIcon icon={faAngleDown} />
                </div>
                <div>
                  <p>{product.name} có dùng chung với các sản phẩm khác được không ?</p>
                  <FontAwesomeIcon icon={faAngleDown} />
                </div>
                <div>
                  <p>{product.name} có tác dụng phụ không ?</p>
                  <FontAwesomeIcon icon={faAngleDown} />                  
                </div>
                <div>
                  <p>Dùng {product.name} có bị phụ thuộc không ?</p>
                  <FontAwesomeIcon icon={faAngleDown} />                  
                </div>
                <div>
                  <p>Dùng {product.name} bao lâu thì khỏi ?</p>
                  <FontAwesomeIcon icon={faAngleDown} />                  
                </div>
              </div>
            </>
            )}  
           <Foot/>  
    </body>
 );
};
const Mobile = () => {
  
return (
  <body>
     
  </body>
);
};
export default ProductDetails;


