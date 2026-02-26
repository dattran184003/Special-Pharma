import React, { useState, useEffect, useRef } from 'react';
import "../../Layout/mudole/navbar.css";
import "../../Layout/Layout.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleDown, faCamera, faCartShopping, faChevronRight, faChevronUp, faMagnifyingGlass, faMobile, faPhone, faRectangleList, faUser } from '@fortawesome/free-solid-svg-icons';
import Product2 from '../product2';
import { Link } from 'react-router-dom';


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
  {name:"Chăm sóc da mặt",l1:2,l2:13},
  {name:"Chăm sóc cơ thể",l1:2,l2:14},
  {name:"Chăm sóc làn da",l1:2,l2:15},
  {name:"Dụng cụ y thế",l1:3,l2:16},
  {name:"Dụng cụ theo dõi",l1:3,l2:17},
  {name:"Dụng cụ sơ cứu",l1:3,l2:18},
  {name:"Khẩu trang",l1:3,l2:19},
  {name:"Thực phẩm chức năng",l1:4,l2:20},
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
    {id:42,img:"42",name:"Systane Ultra (Nước mắt nhân tạo)",ingredient:"Polyethylene Glycol, Propylene Glycol.",uses:"Giảm tạm thời các triệu chứng rát và kích ứng do khô mắt (đặc biệt tốt cho dân văn phòng, người dùng máy tính nhiều, người mới mổ mắt).",use:"Nhỏ 1-2 giọt vào mắt bị bệnh tùy theo nhu cầu.",sideEffects:"Mờ mắt tạm thời ngay sau khi nhỏ (do dung dịch có độ nhớt).",note:"Nếu dùng cùng các thuốc nhỏ mắt khác, nên nhỏ cách nhau 10-15 phút.",preserve:"Vặn chặt nắp, để nơi mát.", class1:1,class2:1,units:"",structure:"",principle:"",t:5},
    {id:43,img:"43",name:"Otrivin 0.1% (Xịt mũi/Nhỏ mũi)",ingredient:"Xylometazoline hydrochloride.",uses:"Giảm nghẹt mũi nhanh chóng do cảm lạnh, viêm mũi dị ứng, viêm xoang.",use:"Người lớn: Xịt/nhỏ 1-2 giọt vào mỗi bên mũi, ngày 2-3 lần.",sideEffects:"Khô niêm mạc mũi, nóng rát mũi.",note:"Không dùng quá 7 ngày liên tục. Dùng lâu dài sẽ gây 'nghiện thuốc' (tình trạng sung huyết mũi tái phát nặng hơn khi ngưng thuốc).",preserve:"Nơi khô ráo.", class1:1,class2:1,units:"",structure:"",principle:"",t:5},
    {id:44,img:"44",name:"Xisat (Nước biển sâu xịt mũi)",ingredient:"Nước biển sâu thiên nhiên (giàu khoáng chất Cu, Zn...).",uses:"Vệ sinh mũi hàng ngày, loại bỏ gỉ mũi, bụi bẩn, làm thông thoáng đường thở, hỗ trợ điều trị viêm mũi xoang.",use:"Xịt 3-4 lần mỗi ngày vào 2 bên mũi. Dùng được lâu dài.",sideEffects:"Không có.",note:"Chọn đúng loại (Xisat xanh dương cho người lớn, Xisat hồng cho trẻ em).",preserve:"Nhiệt độ phòng.", class1:1,class2:1,units:"",structure:"",principle:"",t:5},
    {id:45,img:"45",name:"Prospan (Siro ho con ếch)",ingredient:"Cao khô lá thường xuân.",uses:"Trị ho, làm loãng đờm, giảm co thắt phế quản. Dùng cho cả người lớn và trẻ em.",use:"Có cốc đong kèm theo. Liều lượng tùy độ tuổi ",sideEffects:"Rất hiếm, có thể gây nhuận tràng nhẹ (do thành phần sorbitol).",note:"Lắc kỹ trước khi dùng. Sử dụng được cho trẻ sơ sinh (theo chỉ định) nhưng an toàn nhất là trẻ trên 1 tuổi.",preserve:"Sau khi mở nắp nên dùng hết trong vòng 3 tháng (tùy loại chai).", class1:1,class2:1,units:"",structure:"",principle:"",t:5},
    {id:46,img:"46",name:"Alin (Nhỏ mắt)",ingredient:"Dexamethasone, Neomycin.",uses:"Kháng viêm và kháng khuẩn cho mắt.",use:"",sideEffects:"",note:"Dùng lâu dài có nguy cơ tăng nhãn áp, cần có chỉ định của bác sĩ.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:5},
    {id:47,img:"47",name:"Tobrex (Nhỏ mắt)",ingredient:"Tobramycin (Kháng sinh nhóm Aminoglycoside).",uses:"Điều trị nhiễm khuẩn mắt và mí mắt do vi khuẩn nhạy cảm.",use:"",sideEffects:"",note:"Cần tránh nhiễm bẩn đầu lọ.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:5},
    {id:48,img:"48",name:"Avamys (Xịt mũi Corticoid)",ingredient:"Fluticasone Furoate (Corticoid).",uses:"Điều trị viêm mũi dị ứng (giảm viêm, ngứa, nghẹt mũi) mạn tính.",use:"",sideEffects:"",note:"Tác dụng toàn thân thấp nhưng cần dùng theo chỉ định.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:5},
    {id:49,img:"49",name:"Alpha-chymotrypsin",ingredient:"Alpha-chymotrypsin.",uses:"Chống viêm, chống phù nề (viêm họng, chấn thương).",use:"",sideEffects:"",note:"Dùng theo đơn, thường dùng trong 5-7 ngày.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:5},
    {id:50,img:"50",name:"Doxycycline",ingredient:"Doxycycline (Kháng sinh).",uses:"Điều trị viêm xoang, viêm họng do vi khuẩn, một số bệnh mắt (viêm kết mạc).",use:"",sideEffects:"",note:"Thuốc kháng sinh, phải tuân thủ liệu trình.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:5},
    //6
    {id:51,img:"51",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:6},
    {id:52,img:"52",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:6},
    {id:53,img:"53",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:6},
    {id:54,img:"54",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:6},
    {id:55,img:"55",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:6},
    {id:56,img:"56",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:6},
    {id:57,img:"57",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:6},
    {id:58,img:"58",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:6},
    {id:59,img:"59",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:6},
    {id:60,img:"60",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:6},
    //7
    {id:61,img:"61",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:7},
    {id:62,img:"62",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:7},
    {id:63,img:"63",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:7},
    {id:64,img:"64",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:7},
    {id:65,img:"65",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:7},
    {id:66,img:"66",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:7},
    {id:67,img:"67",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:7},
    {id:68,img:"68",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:7},
    {id:69,img:"69",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:7},
    {id:70,img:"70",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:7},
    //8
    {id:71,img:"71",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:8},
    {id:72,img:"72",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:8},
    {id:73,img:"73",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:8},
    {id:74,img:"74",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:8},
    {id:75,img:"75",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:8},
    {id:76,img:"76",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:8},
    {id:77,img:"77",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:8},
    {id:78,img:"78",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:8},
    {id:79,img:"79",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:8},
    {id:80,img:"80",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:8},
    //9
    {id:81,img:"81",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:9},
    {id:82,img:"82",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:9},
    {id:83,img:"83",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:9},
    {id:84,img:"84",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:9},
    {id:85,img:"85",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:9},
    {id:86,img:"86",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:9},
    {id:87,img:"87",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:9},
    {id:88,img:"88",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:9},
    {id:89,img:"89",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:9},
    {id:90,img:"90",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:9},
    //10
    {id:91,img:"91",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:10},
    {id:92,img:"92",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:10},
    {id:93,img:"93",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:10},
    {id:94,img:"94",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:10},
    {id:95,img:"95",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:10},
    {id:96,img:"96",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:10},
    {id:97,img:"97",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:10},
    {id:98,img:"98",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:10},
    {id:99,img:"99",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:10},
    {id:100,img:"100",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:10},
    //11
    {id:101,img:"101",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:11},
    {id:102,img:"102",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:11},
    {id:103,img:"103",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:11},
    {id:104,img:"104",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:11},
    {id:105,img:"105",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:11},
    {id:106,img:"106",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:11},
    {id:107,img:"107",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:11},
    {id:108,img:"108",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:11},
    {id:109,img:"109",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:11},
    {id:110,img:"110",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:11},
    //12
    {id:111,img:"111",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:12},
    {id:112,img:"112",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:12},
    {id:113,img:"113",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:12},
    {id:114,img:"114",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:12},
    {id:115,img:"115",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:12},
    {id:116,img:"116",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:12},
    {id:117,img:"117",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:12},
    {id:118,img:"118",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:12},
    {id:119,img:"119",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:12},
    {id:120,img:"120",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:12},
    //13
    {id:121,img:"121",name:"La Roche-Posay Effaclar Duo+ (Kem trị mụn, giảm thâm)",ingredient:"Niacinamide, Piroctone Olamine, LHA, Procerad.",uses:"Giảm viêm, giảm mụn sưng đỏ, ngăn ngừa mụn tái phát, giảm thâm mụn và ngăn ngừa sẹo mụn sau viêm.",use:"Thoa một lớp mỏng lên toàn mặt hoặc vùng da bị mụn sau bước làm sạch và toner. Dùng 1-2 lần/ngày.",sideEffects:"Có thể gây khô da, châm chích nhẹ trong thời gian đầu sử dụng.",note:"Buổi sáng nên dùng kèm kem chống nắng phổ rộng.",preserve:"", class1:2,class2:1,units:"",structure:"",principle:"",t:13},
    {id:122,img:"122",name:"Eucerin Sun Fluid Photoaging Control SPF 50+ (Kem chống nắng)",ingredient:"Licochalcone A, Glycyrrhetinic Acid, Broad-spectrum filters.",uses:"Chống nắng phổ rộng bảo vệ da khỏi tia UVA/UVB, ngăn ngừa lão hóa do ánh nắng (Photoaging), và hỗ trợ sửa chữa DNA tổn thương.",use:"Thoa đều lên mặt và cổ 15-20 phút trước khi ra nắng. Thoa lại sau 2-3 giờ.",sideEffects:"Rất hiếm, phù hợp cả da nhạy cảm.",note:"Kết cấu mỏng nhẹ, không gây bít tắc lỗ chân lông.",preserve:"", class1:2,class2:1,units:"",structure:"",principle:"",t:15},
    {id:123,img:"123",name:"Avene Thermal Spring Water (Xịt khoáng)",ingredient:"100% Nước khoáng Avène tinh khiết (giàu Silicate, Kali, Magie, hàm lượng khoáng thấp).",uses:"Làm dịu da tức thì, giảm kích ứng, mẩn đỏ, phục hồi hàng rào bảo vệ da, cung cấp độ ẩm nhẹ.",use:"Giữ chai cách mặt 20-30cm và xịt đều. Để khô tự nhiên hoặc vỗ nhẹ sau 2-3 phút. Dùng bất cứ khi nào da bị kích ứng hoặc thiếu ẩm.",sideEffects:"Không có. Rất an toàn.",note:"Phù hợp cho mọi loại da, kể cả da nhạy cảm và da trẻ sơ sinh.",preserve:"", class1:2,class2:1,units:"",structure:"",principle:"",t:13},
    {id:124,img:"124",name:"Bioderma Sensibio H2O (Nước tẩy trang)",ingredient:"Phức hợp độc quyền D.A.F (Dermatological Advanced Formulation), Micelles.",uses:"Tẩy trang, làm sạch bụi bẩn và lớp trang điểm nhẹ nhàng mà không cần rửa lại bằng nước. Làm dịu da nhạy cảm.",use:"Đổ ra bông tẩy trang và lau nhẹ nhàng khắp mặt cho đến khi bông sạch.",sideEffects:"Không gây kích ứng, không làm khô da.",note:"Loại nắp hồng (Sensibio) chuyên biệt cho da nhạy cảm và da khô.",preserve:"", class1:2,class2:1,units:"",structure:"",principle:"",t:13},
    {id:125,img:"125",name:"Vichy Mineral 89 Booster (Tinh chất cấp ẩm, phục hồi)",ingredient:"89% Nước khoáng núi lửa Vichy, Hyaluronic Acid.",uses:"Cấp ẩm sâu, củng cố hàng rào bảo vệ da, phục hồi và làm da khỏe mạnh hơn, chống lại các tác nhân gây hại từ môi trường.",use:"Dùng 2 giọt thoa đều lên da sau bước làm sạch (toner) và trước các bước dưỡng ẩm/kem đặc trị. Dùng 2 lần/ngày.",sideEffects:"Không có.",note:"Kết cấu dạng gel lỏng, thấm nhanh, không gây bết dính.",preserve:"", class1:2,class2:1,units:"",structure:"",principle:"",t:13},
    {id:126,img:"126",name:"Obagi Professional C Serum 15% (Serum Vitamin C)",ingredient:"L-Ascorbic Acid (Vitamin C nguyên chất) 15%.",uses:"Chống oxy hóa cực mạnh, làm sáng da, mờ thâm nám, kích thích sản sinh collagen.",use:"Dùng 5-7 giọt thoa đều lên mặt vào buổi sáng sau bước làm sạch.",sideEffects:"Có thể gây châm chích nhẹ trong vài lần đầu sử dụng.",note:"Cần bảo quản nơi khô ráo, tránh ánh sáng trực tiếp (Serum C dễ bị oxy hóa và chuyển vàng). Phải dùng kèm kem chống nắng.",preserve:"", class1:2,class2:1,units:"",structure:"",principle:"",t:13},
    {id:127,img:"127",name:"Ziaja Med Anti-Bacterial Face Cleansing Gel (Gel rửa mặt trị mụn)",ingredient:"Chiết xuất lá Manuka, Kẽm Coceth Sulfate.",uses:"Làm sạch sâu, kháng khuẩn, giảm dầu thừa, hỗ trợ điều trị mụn trứng cá, mụn đầu đen.",use:"Làm ướt mặt, lấy một lượng vừa đủ tạo bọt rồi massage nhẹ nhàng, sau đó rửa sạch với nước. Dùng 2 lần/ngày.",sideEffects:"Khô da nhẹ nếu dùng quá nhiều lần.",note:"Giá thành hợp lý và là sản phẩm bán rất chạy trong phân khúc bình dân tại Long Châu.",preserve:"", class1:2,class2:2,units:"",structure:"",principle:"",t:13},
    {id:128,img:"128",name:"Cetaphil Gentle Skin Cleanser (Sữa rửa mặt dịu nhẹ)",ingredient:"Cetyl Alcohol, Propylene Glycol, Sodium Lauryl Sulfate (hàm lượng rất thấp).",uses:"Làm sạch da nhẹ nhàng, không tạo bọt, giữ ẩm. Thích hợp cho da khô, da nhạy cảm, da đang điều trị mụn.",use:"Có thể dùng với nước hoặc dùng khô (thoa lên mặt rồi dùng khăn mềm lau đi). Dùng 2 lần/ngày.",sideEffects:"Rất an toàn, hầu như không gây kích ứng.",note:"Được các bác sĩ da liễu khuyên dùng cho da mẫn cảm.",preserve:"", class1:2,class2:2,units:"",structure:"",principle:"",t:13},
    {id:129,img:"129",name:"SVR Sebiaclear Hydra (Kem dưỡng ẩm cho da mụn)",ingredient:"Niacinamide (5%), Omega Ceramides.",uses:"Dưỡng ẩm chuyên sâu và làm dịu da đang bị khô, kích ứng do điều trị mụn (ví dụ: dùng Tretinoin, Benzoyl Peroxide). Giảm thâm đỏ, phục hồi hàng rào da.",use:"Thoa một lớp mỏng lên da sau bước serum/đặc trị. Dùng 2 lần/ngày.",sideEffects:"Không gây bít tắc lỗ chân lông.",note:"Là sản phẩm bổ sung độ ẩm lý tưởng khi da bị bong tróc do các hoạt chất mạnh.",preserve:"", class1:2,class2:2,units:"",structure:"",principle:"",t:13},
    {id:130,img:"130",name:"Bioderma Atoderm Crème (Kem dưỡng ẩm toàn thân)",ingredient:"Glycerin, Vaseline, Phức hợp Skin Barrier Therapy.",uses:"Dưỡng ẩm, phục hồi hàng rào bảo vệ da khô, rất khô, viêm da cơ địa (eczema). Dùng cho cả mặt và toàn thân.",use:"Thoa lên da đã làm sạch, ngày 1-2 lần.",sideEffects:": Không gây bết dính.",note:"Đặc biệt hiệu quả vào mùa hanh khô hoặc cho người làm việc trong môi trường máy lạnh.",preserve:"", class1:2,class2:1,units:"",structure:"",principle:"",t:15},
       //14
    {id:141,img:"141",name:"Centrum Silver (Cho người lớn tuổi)",ingredient:"Hơn 20 loại Vitamin và Khoáng chất (Vitamin A, C, D, E, K, B-complex, Canxi, Kẽm, Selen...).",uses:"Bổ sung dinh dưỡng toàn diện, tăng cường đề kháng, hỗ trợ sức khỏe xương khớp, tim mạch và thị lực.",use:"Người lớn: Uống 1 viên/ngày, sau bữa ăn.",sideEffects:"Rất hiếm, có thể gây buồn nôn nhẹ.",note:"Nên uống vào buổi sáng hoặc trưa, không uống buổi tối.",preserve:"Đậy kín nắp, nơi khô ráo.", class1:1,class2:1,units:"",structure:"",principle:"",t:20},
    {id:142,img:"142",name:"Blackmores Glucosamine Sulfate 1500 One-A-Day",ingredient:"Glucosamine Sulfate Natri Clorid 1884mg (tương đương 1500mg Glucosamine Sulfate).",uses:"Hỗ trợ điều trị thoái hóa khớp, giảm đau khớp, tăng tiết chất nhờn bôi trơn khớp.",use:"Người lớn: Uống 1 viên/ngày, cùng với bữa ăn.",sideEffects:"Đầy hơi, khó tiêu (ít gặp).",note:"Người dị ứng hải sản (vì Glucosamine chiết xuất từ vỏ giáp xác) hoặc tiểu đường cần tham khảo ý kiến bác sĩ.",preserve:"Dưới 30°C.", class1:1,class2:1,units:"",structure:"",principle:"",t:20},
    {id:143,img:"143",name:"Nature Made Fish Oil (Dầu cá Omega-3)",ingredient:"Dầu cá, chứa các acid béo Omega-3 (EPA và DHA).",uses:"Hỗ trợ tim mạch (giảm Triglyceride), tăng cường chức năng não bộ, tốt cho mắt.",use:"Uống 1-2 viên/ngày, sau bữa ăn.",sideEffects:"Có thể gây ợ hơi (mùi tanh cá).",note:"Uống trong bữa ăn sẽ giảm triệu chứng ợ hơi. Người đang dùng thuốc chống đông máu cần hỏi ý kiến bác sĩ.",preserve:"Nhiệt độ phòng.", class1:1,class2:1,units:"",structure:"",principle:"",t:20},
    {id:144,img:"144",name:"Ostelin Vitamin D & Calcium",ingredient:"Canxi Carbonate, Vitamin D3 (500 IU).",uses:"Hỗ trợ hấp thu Canxi, duy trì xương và răng khỏe mạnh. Dự phòng loãng xương, đặc biệt cho phụ nữ mang thai và người lớn tuổi.",use:"Uống 2 viên/ngày, vào buổi sáng và trưa.",sideEffects:"Táo bón, đầy bụng (do chứa Canxi Carbonate).",note:"Không uống Canxi vào buổi tối (tránh nguy cơ sỏi thận).",preserve:"Dưới 25°C.", class1:1,class2:1,units:"",structure:"",principle:"",t:20},
    {id:145,img:"145",name:"Boganic (Viên nang mềm/bao đường)",ingredient:"Cao Actiso, Cao Rau đắng đất, Cao Bìm bìm.",uses:"Giải độc gan, bảo vệ tế bào gan, lợi mật, thông tiểu. Trị mụn nhọt, vàng da do chức năng gan kém.",use:"2 viên x 3 lần/ngày.",sideEffects:"Có thể gây nhuận tràng nhẹ.",note:"Đây là sản phẩm hỗ trợ chức năng gan, không phải thuốc điều trị các bệnh lý gan nghiêm trọng.",preserve:"Nơi khô ráo.", class1:1,class2:1,units:"",structure:"",principle:"",t:20},
    {id:146,img:"146",name:"Tinh dầu hoa anh thảo Blackmores Evening Primrose Oil (EPO)",ingredient:"Tinh dầu hoa anh thảo, chứa Gamma Linolenic Acid (GLA).",uses:"Hỗ trợ cân bằng nội tiết tố nữ (giảm triệu chứng tiền kinh nguyệt, tiền mãn kinh), cải thiện da khô, tóc khô.",use:"1-3 viên/ngày, cùng bữa ăn.",sideEffects:"Đau đầu, khó chịu dạ dày nhẹ.",note:"Dùng theo liệu trình (ví dụ: 3 tháng uống, 1 tháng nghỉ) để cơ thể điều hòa tự nhiên.",preserve:"Tránh nhiệt độ cao và ánh sáng trực tiếp.", class1:1,class2:2,units:"",structure:"",principle:"",t:20},
    {id:147,img:"147",name:"Tinh Chất Hàu Oyster Plus (Goodhealth)",ingredient:"Tinh chất hàu biển, Kẽm (Zinc).",uses:"Tăng cường sinh lực phái mạnh, cải thiện sức khỏe sinh lý, hỗ trợ sức khỏe tuyến tiền liệt (do Kẽm).",use:"Uống 1-2 viên/ngày, sau bữa ăn.",sideEffects:"Hiếm gặp.",note:"Nam giới có tiền sử dị ứng hải sản nên thận trọng.",preserve:"Đóng nắp kỹ, tránh ẩm.", class1:1,class2:2,units:"",structure:"",principle:"",t:20},
    {id:148,img:"148",name:"Sắc Ngọc Khang (Viên uống trị nám)",ingredient:"Tinh chất mầm đậu nành, Dầu gấc, L-Cystin, Vitamin C.",uses:"Hỗ trợ làm đẹp da, giảm nám da, sạm da, tàn nhang. Cân bằng nội tiết tố nữ.",use:"3 viên/lần, ngày 2 lần.",sideEffects:"Hiếm gặp.",note:"Cần kiên trì sử dụng trong thời gian dài (từ 3-6 tháng) để thấy hiệu quả rõ rệt.",preserve:"Nơi khô ráo, tránh ánh nắng.", class1:1,class2:2,units:"",structure:"",principle:"",t:20},
    {id:149,img:"149",name:"Ginkgo Biloba 120mg (Các hãng Puritan's Pride/Nature's Bounty)",ingredient:"Chiết xuất lá Bạch quả (Ginkgo Biloba Extract).",uses:"Hỗ trợ tuần hoàn máu não, cải thiện trí nhớ, giảm đau đầu, chóng mặt, ù tai.",use:"1-2 viên/ngày, sau ăn.",sideEffects:"Đau bụng nhẹ, đau đầu.",note:"(do thuốc làm loãng máu) hoặc sắp phẫu thuật.",preserve:"Dưới 30°C.", class1:1,class2:2,units:"",structure:"",principle:"",t:20},
    {id:150,img:"140",name:"Men vi sinh Bifina EX/S",ingredient:"Lợi khuẩn Bifidobacterium longum (Bifina), Lactoferrin.",uses:"Bổ sung lợi khuẩn cho đường ruột, hỗ trợ tiêu hóa, giảm táo bón, tiêu chảy. Tăng cường miễn dịch đường ruột.",use:"1 gói/ngày, có thể uống trực tiếp hoặc hòa với nước lạnh/sữa chua.",sideEffects:"Rất an toàn, không có.",note:"Không pha với nước nóng vì sẽ làm chết lợi khuẩn.",preserve:"Nhiệt độ phòng (không cần tủ lạnh).", class1:1,class2:2,units:"",structure:"",principle:"",t:20},
     //15
    {id:161,img:"161",name:"Máy Đo Huyết Áp Điện tử (Máy Đo Bắp tay)",ingredient:"Thân máy (màn hình, bộ xử lý), vòng bít (cuff), và hệ thống bơm/xả khí tự động.",uses:"Theo dõi định kỳ và chẩn đoán sơ bộ tình trạng tăng/hạ huyết áp và rối loạn nhịp tim tại nhà.",use:"Đặt vòng bít ngang tim, giữ im lặng và thư giãn. Bấm nút Start. Đọc kết quả sau khi máy ngừng bơm.",sideEffects:"",note:"Nên đo vào cùng một thời điểm trong ngày. Không đo ngay sau khi ăn, hút thuốc hoặc tập thể dục.",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:17},
    {id:162,img:"162",name:"Nhiệt kế Hồng ngoại (Đo trán/tai)",ingredient:"Cảm biến hồng ngoại, bộ xử lý dữ liệu, màn hình hiển thị LCD.",uses:"Đo lượng năng lượng hồng ngoại phát ra từ cơ thể (trán hoặc màng nhĩ tai) và chuyển đổi thành giá trị nhiệt độ.",use:"Đo thân nhiệt nhanh chóng (giây), không cần chạm, lý tưởng cho trẻ em và người đang ngủ.",sideEffects:"Di chuyển cảm biến trên trán hoặc đặt vào ống tai. Đảm bảo cảm biến sạch trước khi đo.",note:"Nhiệt độ môi trường, mồ hôi hoặc bụi bẩn trên trán có thể ảnh hưởng đến độ chính xác. Nhiệt độ tai thường chính xác hơn nhiệt độ trán.",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:17},
    {id:163,img:"163",name:"Máy Đo Đường Huyết Cá Nhân",ingredient:"Thiết bị thiết yếu để người bệnh tiểu đường tự kiểm soát mức đường huyết tại nhà.",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:17},
    {id:164,img:"164",name:"Máy Xông Khí Dung",ingredient:"Máy nén khí, cốc đựng thuốc (Nebulizer kit), ống dẫn khí, mặt nạ/ống ngậm.",uses:"Máy nén tạo luồng khí mạnh, chuyển thuốc dạng lỏng thành hạt sương mịn để đưa trực tiếp vào đường hô hấp dưới.",use:"Điều trị hiệu quả các bệnh về phổi, phế quản như hen suyễn, viêm phế quản, giúp thông thoáng đường thở.",sideEffects:"Cho thuốc vào cốc, lắp mặt nạ/ống ngậm. Bật máy và hít thở sâu, chậm rãi cho đến khi hết thuốc.",note:"Vệ sinh cốc đựng thuốc và mặt nạ kỹ lưỡng sau mỗi lần dùng để tránh nhiễm khuẩn.",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:16},
    {id:165,img:"165",name:"Khẩu trang Y tế Phổ thông (3-4 Lớp)",ingredient:"Vải không dệt (lớp ngoài chống nước), Màng lọc Meltblown (lõi lọc tĩnh điện), Lớp trong cùng (hút ẩm).",uses:"Ngăn chặn vi khuẩn, bụi thô và giọt bắn đường hô hấp trong môi trường cộng đồng.",use:"Dùng một lần. Bóp thanh nẹp mũi, kéo khẩu trang che kín cằm, tránh chạm tay vào bề mặt ngoài.",sideEffects:"",note:"Thay mới sau khi sử dụng 4-6 giờ hoặc khi bị ẩm/bẩn.",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:19},
    {id:166,img:"166",name:"Nước muối sinh lý (NaCl 0.9%)",ingredient:"Natri Clorid (0.9%), nước cất pha tiêm. Dung dịch đẳng trương.",uses:"Rửa mắt, rửa mũi, súc họng, làm sạch và sát khuẩn vết thương nhỏ.",use:"Dùng ống nhỏ giọt hoặc chai xịt phun sương để vệ sinh mũi họng hàng ngày.",sideEffects:"",note:"Chai dùng để rửa mắt/mũi phải được đậy kín sau khi mở. Không dùng chai/lọ dung tích lớn đã mở nắp quá lâu.",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:16},
    {id:167,img:"167",name:"Bông băng, Gạc y tế, Băng keo cá nhân",ingredient:"Băng dính y tế, miếng gạc (vải không dệt/vải dệt) có khả năng thấm hút, thường được vô trùng.",uses:"Che chắn vết thương hở khỏi bụi bẩn, nước và vi khuẩn, hút dịch và cầm máu sơ bộ.",use:"Rửa sạch vết thương bằng nước muối/sát khuẩn trước khi dán. Thay băng/gạc ít nhất một lần mỗi ngày.",sideEffects:"",note:"Nếu vết thương sâu, chảy máu nhiều hoặc có dấu hiệu nhiễm trùng (sưng, đỏ, nóng), phải đến cơ sở y tế.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:"",t:18},
    {id:168,img:"168",name:"Máy Đo Đường Huyết Cá nhân",ingredient:"Máy đọc, bút lấy máu (Lancet), Que thử (Test strip).",uses:"Máy đo phản ứng điện hóa hoặc quang học giữa glucose trong máu và hóa chất trên que thử.",use:"Kiểm tra nồng độ Glucose trong máu mao mạch, giúp bệnh nhân tiểu đường điều chỉnh chế độ ăn và liều thuốc.",sideEffects:"Lấy một giọt máu nhỏ lên que thử, đưa que vào máy. Máy sẽ hiển thị kết quả sau vài giây.",note:"Que thử phải được bảo quản đúng cách, không quá hạn và phù hợp với đời máy. Phải rửa tay sạch trước khi đo.",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:17},
    {id:169,img:"169",name:"Túi chườm Nóng Lạnh",ingredient:"Vỏ ngoài (cao su hoặc vải), bên trong chứa chất lỏng/gel/nước có khả năng giữ nhiệt.",uses:"Chườm nóng: Giảm đau mỏi cơ, đau bụng kinh. Chườm lạnh: Giảm sưng, bong gân, chấn thương cấp tính.",use:"Chườm nóng: Nhiệt độ không quá $50^\circ\text{C}$ (tránh bỏng). Chườm lạnh: Bọc túi bằng khăn trước khi đặt lên da.",sideEffects:"",note:"Thời gian chườm thường giới hạn 15-20 phút mỗi lần. Không chườm lạnh lên vết thương hở.",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:16},
    {id:170,img:"170",name:"Kim chích máu & Que thử (Vật tư tiêu hao)",ingredient:"Kim chích (Lancet): kim nhỏ, sắc, dùng một lần. Que thử (Test strip): Dải nhựa có chứa hóa chất phản ứng.",uses:"Lấy mẫu máu (Kim chích). Phân tích nồng độ glucose trong máu (Que thử).",use:"Thay kim mới cho mỗi lần chích. Đảm bảo mã code trên que thử khớp với mã code trên máy (nếu có).",sideEffects:"",note:"Không tái sử dụng kim chích. Que thử phải được bảo quản trong lọ kín, tránh ẩm và ánh nắng, vứt bỏ nếu quá hạn.",preserve:"", class1:1,class2:1,units:"",structure:"",principle:"",t:16},

  ];
  const isScreen = windowWidth > 768;
  const content = isScreen ? <Desktop class1={class1} products={products}/> : <Mobile />;

  return (
    <body>
      {content}
    </body>
  );
};

const Desktop = ({class1,products  }) => {
  const [hoveredValue, setHoveredValue] = useState(null);
  const [openItemId, setOpenItemId] = useState(null);
  const handleItemClick = (itemId,e) => {
  setOpenItemId(prevId => (prevId === itemId ? null : itemId));
  setHoveredValue(e);
  };
  
  const handleMouseEnter = (e) => {
    setHoveredValue(e);
  };
  const type1Products = products.filter(product => product.t === hoveredValue);
  return (
    <body class='Desktop'>
        <div class='Navbar'>
          <div class='Navbar-top'>
            <div class='Navbar-top1'>
              <Link to="/" style={{margin:"auto"}}><img src='/imges/logo.png' alt=''></img></Link>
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
                <button style={{margin:"15px 20px auto auto"}}><Link to= "/login" style={{color:"#000",textDecoration: "none"}}>Đăng nhập</Link></button>
                <button style={{margin:"15px auto auto 20px"}}><Link to= "/cart" style={{color:"#000",textDecoration: "none"}}>Giỏ hàng</Link></button>
              </div>
            </div>
          </div>
          <div class='Navbar-under'>
            <div class='content' onClick={() => handleItemClick(1,1)}>
              <span>Thuốc</span>
            </div>
            <div class='content' onClick={() => handleItemClick(2,13)}>
              <span>Dược mỹ phẩm </span>
            </div>
            <div class='content'>
              <span>Chăm sóc cá nhân</span>
            </div>
            <div class='content'onClick={() => handleItemClick(3,16)}>
              <span>Thiết bị y tế </span>
            </div>
            <div class='content'onClick={() => handleItemClick(4,20)}>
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
                  <li class='list-nd' onMouseEnter={() => handleMouseEnter(item.l2)} style={{background: hoveredValue === item.l2 ?"#fff" :""}}>{item.name}</li>
                  <li class='list-dg' style={{display: hoveredValue === item.l2 ?"none" :""}}></li>
                </>
                ))} 
              </ul>
              <div class="vertical-product">
                <h3>Thuốc không kê đơn</h3>
                <div style={{display:"flex"}}>
                 {products.filter(products => products.class1 === 1 && products.t === hoveredValue && products.class2 === 1).map((product) => (
                  <div style={{width:"calc(100%/5)"}}>
                   <Product2 key={products.id} product={product}/>
                  </div>
                  ))}
                </div>
                <h3>Thuốc kê đơn</h3>
                <div style={{display:"flex"}}>
                  {products.filter(products => products.class1 === 1 && products.t ===hoveredValue && products.class2 === 2).map((product) => (
                  <div style={{width:"calc(100%/5)"}}>
                   <Product2 key={products.id} product={product}/>
                  </div>
                  ))} 
                </div>
                <h4 style={{margin:"10px",color: "#1a56db" }}>Danh sách thuốc</h4>
                <div class="product-grid">
                  {products.filter(products =>  products.t === hoveredValue).map((product) => (
                    <div key={product.id} class="product-item">
                     {product.name}{product.id}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div class="list-container" style={{display: openItemId === 2 ? "flex":"none"}}>
              <ul class="vertical-list">
                {class1.filter(class1 =>  class1.l1 === 2).map((item) => (
                 <>  
                  <li class='list-nd' onMouseEnter={() => handleMouseEnter(item.l2)} style={{background: hoveredValue === item.l2 ?"#fff" :""}}>{item.name}</li>
                  <li class='list-dg' style={{display: hoveredValue === item.l2 ?"none" :""}}></li>
                </>
                ))} 
              </ul>
              <div class="vertical-product">
                <h3>Danh sách sản phẩm</h3>
                {type1Products.length > 0 ? (
                <>
                  <div style={{display:"flex"}}>
                  {products.filter(products => products.class1 === 2 && products.t === hoveredValue && products.class2 === 1).map((product) => (
                    <div style={{width:"calc(100%/5)"}}>
                    <Product2 key={products.id} product={product}/>
                    </div>
                    ))}
                  </div>
                  <div style={{display:"flex",marginTop:"10px"}}>
                  {products.filter(products => products.class1 === 2 && products.t === hoveredValue && products.class2 === 2).map((product) => (
                    <div style={{width:"calc(100%/5)"}}>
                    <Product2 key={products.id} product={product}/>
                    </div>
                    ))}
                  </div>
                  <h4 style={{margin:"10px",color: "#1a56db" }}>Danh sách tên thuốc</h4>
                  <div class="product-grid">
                    {products.filter(products =>  products.t === hoveredValue).map((product) => (
                      <div key={product.id} class="product-item">
                      {product.name}{product.id}
                      </div>
                    ))}
                  </div>
                </>
                ) : (
                  <p style={{textAlign:"center",fontSize:"20px"}}>Không có sản phẩm</p>
                )}
              </div>
            </div>
            <div class="list-container" style={{display: openItemId === 3 ? "flex":"none"}}>
              <ul class="vertical-list">
                {class1.filter(class1 =>  class1.l1 === 3).map((item) => (
                 <>  
                  <li class='list-nd' onMouseEnter={() => handleMouseEnter(item.l2)} style={{background: hoveredValue === item.l2 ?"#fff" :""}}>{item.name}</li>
                  <li class='list-dg' style={{display: hoveredValue === item.l2 ?"none" :""}}></li>
                </>
                ))} 
              </ul>
              <div class="vertical-product">
                <h3>Danh sách sản phẩm</h3>
                {type1Products.length > 0 ? (
                <>
                  <div style={{display:"flex"}}>
                  {products.filter(products =>  products.t === hoveredValue && products.class2 === 1).map((product) => (
                    <div style={{width:"calc(100%/5)"}}>
                    <Product2 key={products.id} product={product}/>
                    </div>
                    ))}
                  </div>
                  <div style={{display:"flex",marginTop:"10px"}}>
                  {products.filter(products =>  products.t === hoveredValue && products.class2 === 2).map((product) => (
                    <div style={{width:"calc(100%/5)"}}>
                    <Product2 key={products.id} product={product}/>
                    </div>
                    ))}
                  </div>
                  <h4 style={{margin:"10px",color: "#1a56db" }}>Danh sách tên thuốc</h4>
                  <div class="product-grid">
                    {products.filter(products =>  products.t === hoveredValue).map((product) => (
                      <div key={product.id} class="product-item">
                      {product.name}{product.id}
                      </div>
                    ))}
                  </div>
                </>
                ) : (
                  <p style={{textAlign:"center",fontSize:"20px"}}>Không có sản phẩm</p>
                )}
              </div>
            </div>
            <div class="list-container" style={{display: openItemId === 4 ? "flex":"none"}}>
              <ul class="vertical-list">
                {class1.filter(class1 =>  class1.l1 === 4).map((item) => (
                 <>  
                  <li class='list-nd' onMouseEnter={() => handleMouseEnter(item.l2)} style={{background: hoveredValue === item.l2 ?"#fff" :""}}>{item.name}</li>
                  <li class='list-dg' style={{display: hoveredValue === item.l2 ?"none" :""}}></li>
                </>
                ))} 
              </ul>
              <div class="vertical-product">
                <h3>Danh sách sản phẩm</h3>
                {type1Products.length > 0 ? (
                <>
                  <div style={{display:"flex"}}>
                  {products.filter(products =>  products.t === hoveredValue && products.class2 === 1).map((product) => (
                    <div style={{width:"calc(100%/5)"}}>
                    <Product2 key={products.id} product={product}/>
                    </div>
                    ))}
                  </div>
                  <div style={{display:"flex",marginTop:"10px"}}>
                  {products.filter(products =>  products.t === hoveredValue && products.class2 === 2).map((product) => (
                    <div style={{width:"calc(100%/5)"}}>
                    <Product2 key={products.id} product={product}/>
                    </div>
                    ))}
                  </div>
                  <h4 style={{margin:"10px",color: "#1a56db" }}>Danh sách tên thuốc</h4>
                  <div class="product-grid">
                    {products.filter(products =>  products.t === hoveredValue).map((product) => (
                      <div key={product.id} class="product-item">
                      {product.name}{product.id}
                      </div>
                    ))}
                  </div>
                </>
                ) : (
                  <p style={{textAlign:"center",fontSize:"20px"}}>Không có sản phẩm</p>
                )}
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
