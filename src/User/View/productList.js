import React, { useState, useEffect} from 'react';
import "../Layout/Layout.css";
import "../Layout/productList.css";
import Product from './product';
import Product1 from './product1';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAnglesDown, faCheck, faRectangleList, faTable } from '@fortawesome/free-solid-svg-icons';

function ProductList() {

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
const isScreen = windowWidth > 768;
const content = isScreen ? <Desktop /> : <Mobile />;

return (
  <body>
    {content}
  </body>
);
};
const Desktop = () => {

  // thành phần ingredient - uses công dụng - use cách dùng  - sideEffects tác dụng phụ  - note lưu ý - preserve bảo quản - class1 loại thuốc - class2 thuốc ko kê đơn(1 = 0tc) - structure cấu tạo - principle nguyên lý
  const products = [
    //Thuốc Giảm đau - Hạ sốt
    {id:1,img:"1",name:"Panadol Extra (Hộp đỏ)",ingredient:"Paracetamol 500mg, Caffeine 65mg.",uses:"Điều trị các cơn đau từ nhẹ đến vừa (đau đầu, đau nửa đầu, đau răng, đau bụng kinh, đau cơ) và hạ sốt. Caffeine giúp tăng cường hiệu quả giảm đau của Paracetamol.",use:"Người lớn và trẻ em trên 12 tuổi: Uống 1-2 viên mỗi 4-6 giờ nếu cần. Không uống quá 8 viên/ngày.",sideEffects:"Có thể gây mất ngủ, bồn chồn (do Caffeine), nổi mẩn da (hiếm gặp). Dùng quá liều gây hại gan nghiêm trọng.",note:"Không dùng chung với các thuốc khác chứa Paracetamol. Tránh uống trà, cà phê khi dùng thuốc.",preserve:"Nơi khô ráo, dưới 30⁰C.", class1:1,class2:1,units:"",structure:"",principle:""},
    {id:2,img:"2",name:"Efferalgan 500mg (Viên sủi)",ingredient:"Paracetamol 500mg.",uses:"Hạ sốt nhanh và giảm các cơn đau thông thường (đau đầu, đau răng, đau nhức cơ). Dạng sủi giúp thuốc hấp thu nhanh.",use:"Hòa tan hoàn toàn viên sủi vào một cốc nước. Người lớn: 1-2 viên/lần, cách nhau ít nhất 4 giờ. Tối đa 4g/ngày.",sideEffects:"Hiếm gặp (phát ban, dị ứng). Dùng liều cao kéo dài gây tổn thương gan.",note:"Thuốc có chứa nhiều muối (Natri), người bệnh cao huyết áp hoặc đang ăn kiêng muối cần thận trọng.",preserve:"Đậy kín nắp ống ngay sau khi lấy thuốc, để nơi khô ráo, tránh ẩm.", class1:1,class2:1,units:"",structure:"",principle:""},
    {id:3,img:"3",name:"Hapacol 250 (Dạng gói sủi bọt - Cho trẻ em)",ingredient:"Paracetamol 250mg.",uses:"Hạ sốt, giảm đau cho trẻ em trong các trường hợp: cảm cúm, sốt xuất huyết, mọc răng, sau tiêm chủng.",use:"Hòa tan gói thuốc vào nước. Liều dùng dựa theo cân nặng (thường là $10-15\text{mg/kg}$ cân nặng/lần). Cách nhau 4-6 giờ/lần.",sideEffects:"Rất hiếm gặp ở liều điều trị. Có thể gây dị ứng da.",note:"Không tự ý dùng thuốc giảm đau quá 5 ngày cho trẻ nếu không có chỉ định bác sĩ.",preserve:"Nơi thoáng mát, tránh ánh sáng trực tiếp.", class1:1,class2:1,units:"",structure:"",principle:""},
    {id:4,img:"4",name:"Gofen 400 (Viên nang mềm)",ingredient:"Ibuprofen 400mg (Nhóm NSAID).",uses:"Giảm đau, kháng viêm mạnh hơn Paracetamol (đau răng, đau bụng kinh dữ dội, đau xương khớp). Hạ sốt.",use:"Người lớn và trẻ trên 12 tuổi: Uống 1 viên mỗi 4-6 giờ khi đau. Phải uống sau khi ăn no để tránh hại dạ dày.",sideEffects:"Đau dạ dày, buồn nôn, ợ nóng. Dùng lâu dài có thể gây loét dạ dày.",note:"Không dùng cho người bị loét dạ dày tá tràng, người bị hen suyễn mẫn cảm với Aspirin, phụ nữ mang thai 3 tháng cuối.",preserve:"Nơi khô ráo, dưới 30⁰C.", class1:1,class2:1,units:"",structure:"",principle:""},
    {id:5,img:"5",name:"Tiffy Dey (Vỉ màu xanh lá)",ingredient:"Paracetamol 500mg, Chlorpheniramine 2mg, Phenylephrine 10mg.",uses:"Điều trị các triệu chứng cảm cúm: Sốt, đau đầu, sổ mũi, nghẹt mũi.",use:"Người lớn: Uống 1-2 viên/lần, ngày 2-3 lần.",sideEffects:"Gây buồn ngủ (do Chlorpheniramine), khô miệng, bí tiểu (ở người cao tuổi).",note:"Thuốc gây buồn ngủ, không nên lái xe hoặc vận hành máy móc sau khi uống.",preserve:"Nơi khô ráo, tránh ẩm.", class1:1,class2:1,units:"",structure:"",principle:""},
    {id:6,img:"6",name:"Effe-Paralgan Codeine",ingredient:"Paracetamol, Codeine.",uses:"Giảm đau vừa đến nặng, ho khan.",use:"Theo chỉ định của bác sĩ.",sideEffects:"Buồn ngủ, chóng mặt, táo bón.",note:"Nguy cơ phụ thuộc thuốc (nghiện), không dùng cho trẻ em dưới 12 tuổi và phụ nữ cho con bú (nếu chuyển hóa Codeine cực nhanh).",preserve:"Nơi khô ráo.", class1:1,class2:2,units:"",structure:"",principle:""},
    {id:7,img:"7",name:"Celebrex",ingredient:"Celecoxib 200mg.",uses:"Giảm đau, kháng viêm trong thoái hóa khớp, viêm khớp (NSAID chọn lọc COX-2).",use:"Theo chỉ định của bác sĩ.",sideEffects:"",note:"Chống chỉ định với người dị ứng với thuốc Sulfonamide. Người có bệnh tim mạch cần thận trọng.",preserve:"Nơi khô ráo.", class1:1,class2:2,units:"",structure:"",principle:""},
    {id:8,img:"8",name:"Mobic",ingredient:"Meloxicam 7.5mg/15mg.",uses:"Kháng viêm, giảm đau trong thoái hóa khớp, viêm khớp dạng thấp.",use:"Theo chỉ định của bác sĩ.",sideEffects:"",note:"Thận trọng với người có tiền sử loét dạ dày, cần theo dõi chặt chẽ.",preserve:"Nơi khô ráo.", class1:1,class2:2,units:"",structure:"",principle:""},
    {id:9,img:"9",name:"Voltaren (Diclofenac uống)",ingredient:"Diclofenac (NSAID).",uses:"Giảm đau và kháng viêm mạnh trong bệnh xương khớp, sau phẫu thuật.",use:"Theo chỉ định của bác sĩ.",sideEffects:"",note:"Dùng liều thấp nhất có hiệu quả, nguy cơ tim mạch (nhồi máu cơ tim, đột quỵ) và tiêu hóa cao hơn so với Paracetamol.",preserve:"Nơi khô ráo.", class1:1,class2:2,units:"",structure:"",principle:""},
    {id:10,img:"10",name:"Tramadol",ingredient:"Tramadol.",uses:"Giảm đau trung ương (giảm đau vừa và nặng).",use:"Theo chỉ định của bác sĩ.",sideEffects:"",note:"Nguy cơ gây nghiện, buồn ngủ, co giật. Bắt buộc phải có đơn bác sĩ.",preserve:"Nơi khô ráo.", class1:1,class2:2,units:"",structure:"",principle:""},
    //Thuốc Tiêu hóa - Dạ dày
    {id:11,img:"11",name:"Gaviscon (Dạng gói hỗn dịch)",ingredient:"Natri alginate, Natri bicarbonate, Calci carbonate.",uses:"Điều trị trào ngược dạ dày thực quản (GERD). Thuốc tạo lớp màng chắn ngăn axit trào ngược lên thực quản, giảm nhanh ợ nóng, ợ chua.",use:"Người lớn và trẻ >12 tuổi: 1-2 gói/lần. Uống sau bữa ăn và trước khi đi ngủ.",sideEffects:"Rất hiếm, có thể gây đầy hơi nhẹ.",note:"Nếu triệu chứng không giảm sau 7 ngày cần đi khám. Thận trọng với người cần kiêng muối.",preserve:"Không để trong tủ lạnh, giữ ở nhiệt độ phòng.", class1:1,class2:1,units:"",structure:"",principle:""},
    {id:12,img:"12",name:"Yumangel (Thuốc dạ dày chữ Y)",ingredient:"Almagate 1g.",uses:"Trung hòa axit dịch vị. Giảm các triệu chứng: đau dạ dày, ợ chua, buồn nôn, trào ngược.",use:"Người lớn: 1 gói/lần, ngày uống 4 lần. Uống sau khi ăn 1-2 giờ và trước khi đi ngủ.",sideEffects:"Có thể gây táo bón hoặc tiêu chảy nhẹ.",note:"Dùng cách xa các thuốc khác (đặc biệt là Tetracyclin) khoảng 2 giờ để tránh tương tác thuốc.",preserve:"Nơi khô ráo.", class1:1,class2:1,units:"",structure:"",principle:""},
    {id:13,img:"13",name:"Smecta (Dạng bột pha)",ingredient:"Diosmectite 3g.",uses:"Điều trị tiêu chảy cấp và mạn tính. Bảo vệ niêm mạc ruột.",use:"Hòa bột với khoảng 50ml nước. Người lớn: Trung bình 3 gói/ngày. Tiêu chảy cấp có thể tăng liều gấp đôi khởi đầu",sideEffects:"Có thể gây táo bón (nếu dùng quá liều hoặc dùng kéo dài).",note:"Trong tiêu chảy cấp, phải kết hợp bổ sung nước và điện giải (Oresol), đặc biệt ở trẻ em.",preserve:"Nơi khô ráo.", class1:1,class2:1,units:"",structure:"",principle:""},
    {id:14,img:"14",name:"Phosphalugel (Thuốc sữa gói vàng)",ingredient:"Aluminium phosphate 20%.",uses:"Kháng axit dạ dày, làm dịu cơn đau bỏng rát và khó chịu do viêm loét dạ dày, thoát vị khe thực quản.",use:"Người lớn: 1-2 gói/lần, ngày 2-3 lần. Uống khi xuất hiện cơn đau hoặc theo hướng dẫn cụ thể của từng bệnh lý.",sideEffects:"Thường gặp nhất là táo bón (do chứa nhôm).",note:"Nên uống nhiều nước khi dùng thuốc để hạn chế táo bón.",preserve:"Nhiệt độ phòng.", class1:1,class2:1,units:"",structure:"",principle:""},
    {id:15,img:"15",name:"Berberin (Các dòng nội địa như Berberin Mộc Hương)",ingredient:"Berberin clorid (chiết xuất từ cây Vàng đắng).",uses:"Trị tiêu chảy, lỵ trực khuẩn, viêm ruột, đau bụng đi ngoài. Đây là thuốc kháng sinh thực vật an toàn.",use:"Tùy theo hàm lượng viên (thường 10mg hoặc 50mg). Người lớn thường uống 12-15 viên (loại 10mg) chia 2 lần/ngày. (Cần xem kỹ hướng dẫn trên lọ cụ thể).",sideEffects:"Hiếm gặp, có thể gây buồn nôn nhẹ.",note:"Chống chỉ định tuyệt đối cho phụ nữ mang thai (vì gây kích thích co bóp tử cung).",preserve:"Nơi khô, tránh ánh sáng.", class1:1,class2:1,units:"",structure:"",principle:""},
    {id:16,img:"16",name:"Omeprazole 20mg",ingredient:"Omeprazole (PPI).",uses:"Điều trị loét dạ dày tá tràng, trào ngược dạ dày thực quản (GERD), hội chứng Zollinger-Ellison.",use:"",sideEffects:"",note:"Dùng lâu dài có nguy cơ loãng xương, thiếu Magie, nhiễm trùng ruột. Cần có chỉ định và theo dõi của bác sĩ.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:""},
    {id:17,img:"17",name:"Esomeprazole 40mg",ingredient:"Esomeprazole (PPI thế hệ mới).",uses:"Ức chế tiết axit mạnh, điều trị viêm loét, trào ngược nặng.",use:"",sideEffects:"",note:"Liều cao thường dùng trong thời gian giới hạn.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:""},
    {id:18,img:"18",name:"Domperidone",ingredient:"Domperidone.",uses:"Chống nôn, tăng nhu động dạ dày, giảm đầy bụng khó tiêu.",use:"",sideEffects:"",note:"Nguy cơ rối loạn nhịp tim (hiếm), cần thận trọng với người có bệnh tim mạch.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:""},
    {id:19,img:"19",name:"Cisapride",ingredient:"Cisapride.",uses:"Điều trị các rối loạn nhu động tiêu hóa nghiêm trọng.",use:"",sideEffects:"",note:"Bị hạn chế sử dụng do nguy cơ tim mạch cao, chỉ dùng khi có chỉ định rất chặt chẽ.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:""},
    {id:20,img:"20",name:"Metoclopramide",ingredient:"Metoclopramide.",uses:"Chống nôn, thúc đẩy nhu động dạ dày ruột.",use:"",sideEffects:"",note:"Dùng liều cao hoặc kéo dài có thể gây rối loạn vận động (hội chứng ngoại tháp), cần theo dõi.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:""},
    //VITAMIN & BỒI BỔ SỨC KHỎE
    {id:21,img:"21",name:"Berocca Performance (Viên sủi cam)",ingredient:"Vitamin nhóm B, Vitamin C, Canxi, Magie, Kẽm.",uses:"Bổ sung năng lượng, giảm mệt mỏi, tăng cường sự tỉnh táo và tập trung. Tăng sức đề kháng.",use:"Hòa tan 1 viên trong ly nước. Người lớn và trẻ em trên 12 tuổi: 1 viên/ngày. Nên uống vào buổi sáng.",sideEffects:"Có thể làm nước tiểu chuyển sang màu vàng đậm (do Vitamin B2 - vô hại).",note:"Không dùng cho người bị sỏi thận (do lượng Vitamin C cao).",preserve:"Đậy chặt nắp tuýp thuốc, để nơi khô ráo dưới 30⁰C.", class1:1,class2:1,units:"",structure:"",principle:""},
    {id:22,img:"22",name:"Enervon C (Lọ thủy tinh)",ingredient:"Vitamin C 500mg, Vitamin B-Complex.",uses:"Tăng cường sức đề kháng, phòng ngừa cảm cúm, hỗ trợ hồi phục sức khỏe sau bệnh.",use:"Uống 1 viên mỗi ngày. Uống trong hoặc sau bữa ăn.",sideEffects:"Dùng liều cao kéo dài có thể gây loét dạ dày hoặc sỏi thận.",note:"Tránh uống vào buổi tối vì Vitamin C liều cao có thể gây khó ngủ hoặc kích thích thần kinh.",preserve:"Nơi khô ráo, tránh ánh sáng.", class1:1,class2:1,units:"",structure:"",principle:""},
    {id:23,img:"23",name:"Enat 400 (Vitamin E thiên nhiên)",ingredient:"Vitamin E 400 IU",uses:"Chống oxy hóa, làm đẹp da, giữ ẩm, ngăn ngừa lão hóa. Hỗ trợ sức khỏe sinh sản.",use:"Uống 1 viên/ngày ngay sau bữa ăn (Vitamin E tan trong dầu nên cần chất béo để hấp thụ).",sideEffects:"Rất hiếm. Dùng quá liều gây tiêu chảy, đau bụng.",note:"Phụ nữ muốn làm đẹp thường uống theo đợt (uống 1-2 tháng, nghỉ 1 thời gian) để tránh tích lũy thừa vitamin trong cơ thể.",preserve:"Nơi mát, tránh ánh nắng trực tiếp làm hỏng viên nang.", class1:1,class2:1,units:"",structure:"",principle:""},
    {id:24,img:"24",name:"Canxi Corbiere (Dạng ống thủy tinh/nhựa)",ingredient:"Calcium Glucoheptonate, Vitamin C, Vitamin PP.",uses:"Bổ sung canxi cho trẻ em còi xương, phụ nữ mang thai, người già loãng xương. Hỗ trợ phục hồi sau gãy xương.",use:"Trẻ em: 1 ống/ngày (uống vào buổi sáng). Người lớn: 1-2 ống/ngày (uống vào buổi sáng và trưa).",sideEffects:"Đầy bụng, táo bón nhẹ (ít hơn so với các loại canxi viên nén).",note:"Không uống canxi vào buổi tối để tránh nguy cơ sỏi thận.",preserve:"Tránh ánh sáng.", class1:1,class2:1,units:"",structure:"",principle:""},
    {id:25,img:"25",name:"Hoạt huyết dưỡng não Cebraton Traphaco",ingredient:"Cao Đinh lăng, Cao Bạch quả (Ginkgo Biloba).",uses:"Tăng cường tuần hoàn não, giảm đau đầu, chóng mặt, hoa mắt, suy giảm trí nhớ, rối loạn tiền đình.",use:"Người lớn: Uống 1-2 viên/lần, ngày 2 lần.",sideEffects:"Có thể gây rối loạn tiêu hóa nhẹ.",note:"Chống chỉ định cho người đang chảy máu, phụ nữ có thai, người chuẩn bị phẫu thuật (do thuốc làm loãng máu).",preserve:"Nơi khô ráo.", class1:1,class2:1,units:"",structure:"",principle:""},
    {id:26,img:"26",name:"Vitamin D liều cao Calcifediol",ingredient:"Dạng Vitamin D hoạt tính mạnh.",uses:"Điều trị suy tuyến cận giáp, loạn dưỡng xương thận, còi xương đề kháng Vitamin D.",use:"",sideEffects:"",note:"Nguy cơ tăng Canxi máu, cần theo dõi nồng độ trong máu.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:""},
    {id:27,img:"27",name:"Sắt tiêm tĩnh mạch Venofer",ingredient:"Complex Sắt III Hydroxide Sucrose.",uses:"Điều trị thiếu máu do thiếu sắt nặng (không đáp ứng với thuốc uống).",use:"",sideEffects:"",note:"Phải tiêm tại cơ sở y tế vì nguy cơ sốc phản vệ.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:""},
    {id:28,img:"28",name:"Vitamin K tiêm",ingredient:"Phytomenadione.",uses:"Điều trị hoặc dự phòng chảy máu do thiếu Vitamin K, bệnh gan.",use:"",sideEffects:"",note:"Dùng trong bệnh viện cho các trường hợp cấp cứu hoặc chuẩn bị phẫu thuật.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:""},
    {id:29,img:"29",name:"Cyanocobalamin liều cao (B12 tiêm)",ingredient:"Vitamin B12.",uses:"Điều trị thiếu máu ác tính, bệnh thần kinh do thiếu B12.",use:"",sideEffects:"",note:"Thường tiêm bắp, phải theo dõi liều lượng.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:""},
    {id:30,img:"30",name:"Acid Folic liều cao",ingredient:"Acid Folic 5mg.",uses:"Điều trị thiếu máu hồng cầu to do thiếu Folate.",use:"",sideEffects:"",note:"Liều cao được coi là ETC, thường dùng theo liệu trình.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:""},
    //THUỐC BÔI NGOÀI DA & DÁN
    {id:31,img:"31",name:"Voltaren Emulgel (Tuýp gel giảm đau)",ingredient:"Diclofenac diethylamine (NSAID).",uses:"Bôi giảm đau, kháng viêm tại chỗ trong các trường hợp: viêm gân, bong gân, đau lưng, đau khớp, chấn thương thể thao.",use:"Bôi một lượng gel nhỏ vào vùng đau, xoa nhẹ nhàng 3-4 lần/ngày.",sideEffects:"Có thể gây kích ứng da, ngứa hoặc đỏ da tại chỗ bôi.",note:"Không bôi lên vết thương hở, vùng da bị trầy xước hoặc mắt.",preserve:"dưới 30⁰C.", class1:1,class2:1,units:"",structure:"",principle:""},
    {id:32,img:"32",name:"Dermatix Ultra (Gel trị sẹo)",ingredient:"Cyclic, Polymeric siloxanes, Vitamin C ester.",uses:"Làm mờ sẹo lồi, sẹo phì đại, sẹo do phẫu thuật, chấn thương hoặc bỏng. Giúp làm phẳng, mềm và sáng màu sẹo.",use:"Bôi một lượng rất mỏng lên vết sẹo đã lành (đã khô mày). Ngày 2 lần.",sideEffects:"Ít gặp, có thể gây ngứa nhẹ.",note:"Chỉ bôi lên vết thương đã lành hoàn toàn. Hiệu quả tốt nhất với sẹo mới (dưới 2 năm).",preserve:"dưới 25⁰C.", class1:1,class2:1,units:"",structure:"",principle:""},
    {id:33,img:"33",name:"Bepanthen Balm (Kem hăm)",ingredient:"Dexpanthenol (Tiền chất Vitamin B5), Lanolin.",uses:"Phòng và trị hăm tã ở trẻ sơ sinh. Chăm sóc đầu ti bị nứt cổ gà ở mẹ cho con bú. Dưỡng ẩm da khô nứt nẻ.",use:"Bôi sau mỗi lần thay tã cho bé hoặc bôi lên vùng da khô nứt ngày 2-3 lần.",sideEffects:"Rất an toàn, hiếm khi gây kích ứng.",note:"Nếu dùng cho nứt cổ gà, cần lau sạch kem trước khi cho bé bú.",preserve:"dưới 25⁰C.", class1:1,class2:1,units:"",structure:"",principle:""},
    {id:34,img:"34",name:"Salonpas (Cao dán)",ingredient:"Methyl Salicylate, l-Menthol.",uses:"Giảm đau, kháng viêm trong các cơn đau cơ, đau cổ, đau lưng, bầm tím, bong gân.",use:"Dán lên vùng đau. Gỡ bỏ sau 8 giờ.",sideEffects:"Có thể gây nóng rát, mẩn đỏ tại chỗ dán nếu da nhạy cảm.",note:"Không dán lên vết thương hở, vùng da trầy xước hay niêm mạc mắt.",preserve:"Gấp kín miệng bao sau khi mở.", class1:1,class2:1,units:"",structure:"",principle:""},
    {id:35,img:"35",name:"Thuốc sát trùng ngoài da Povidone Iodine 10%",ingredient:"Povidone Iodine.",uses:"Sát trùng vết thương nhỏ, trầy xước, da trước khi tiêm.",use:"",sideEffects:"",note:"Thận trọng với người dị ứng Iodine, không dùng cho vết thương sâu.",preserve:"", class1:1,class2:1,units:"",structure:"",principle:""},
    {id:36,img:"36",name:"Silkron (Kem 7 màu)",ingredient:"Betamethasone (Corticoid), Clotrimazole (Kháng nấm), Gentamicin (Kháng sinh).",uses:"Điều trị viêm da có nhiễm trùng hoặc nấm, hăm da, nấm da, chàm (eczema).",use:"Thoa một lớp mỏng lên vùng da bị bệnh, ngày 2 lần (sáng - tối).",sideEffects:"Dùng lâu dài có thể gây teo da, rạn da (do chứa Corticoid).",note:"Không dùng quá 2 tuần liên tục. Không bôi diện rộng. Không dùng cho vết thương hở.",preserve:"Nơi mát.", class1:1,class2:2,units:"",structure:"",principle:""},
    {id:37,img:"37",name:"Fucidin Cream/Ointment",ingredient:"Fusidic Acid (Kháng sinh).",uses:"Điều trị nhiễm khuẩn da do tụ cầu khuẩn và liên cầu khuẩn.",use:"",sideEffects:"",note:"Chỉ dùng khi có bằng chứng nhiễm khuẩn hoặc nguy cơ cao, để tránh kháng thuốc.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:""},
    {id:38,img:"38",name:"Dermovate (Clobetasol Propionate)",ingredient:"Clobetasol Propionate (Corticoid cực mạnh).",uses:"Điều trị các bệnh ngoài da kháng trị (vẩy nến, chàm).",use:"",sideEffects:"",note:"Dùng trên diện rộng hoặc thời gian dài gây hấp thu toàn thân và tác dụng phụ nặng.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:""},
    {id:39,img:"39",name:"Ketoconazole Cream",ingredient:"Ketoconazole (Kháng nấm).",uses:"Điều trị nấm da, lang ben, nấm Candida ngoài da.",use:"",sideEffects:"",note:"Với nấm da diện rộng hoặc dai dẳng cần có chỉ định của bác sĩ.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:""},
    {id:40,img:"40",name:"Tacrolimus Ointment",ingredient:"Tacrolimus (Thuốc điều hòa miễn dịch tại chỗ).",uses:"Điều trị chàm (viêm da cơ địa) nặng, không đáp ứng với Corticoid.",use:"",sideEffects:"",note:"Cần giám sát chặt chẽ khi sử dụng do cơ chế tác dụng phức tạp.",preserve:"", class1:1,class2:2,units:"",structure:"",principle:""},
    //5
    {id:41,img:"41",name:"",ingredient:"",uses:"",use:"",sideEffects:"",note:"",preserve:"", class1:1,class2:1,units:"",structure:"",principle:""},

  ];
  const [filter,setfilter] = useState(true);
  const [formproduct, setformproduct] = useState(true);
  const handlefilter = () => {
    setfilter(!filter)
  };
  const handleform = () => {
    setformproduct(!formproduct)
  };
  const [loc,setloc] = useState(0);
  const handleproduct = (value) => {
    if(loc !== value)
    {
      setloc(value);
    }
    else
    {
      setloc(0);
    }
  };
  const [listproduct,setlistproduct] = useState([]);
  useEffect(() => {
    switch (loc) {
      case 0:  
        const newProductList = [...products];
        setlistproduct(newProductList);
        break;
      case 1:  
        const sellWell = products.filter(product => product.id > 6);
        setlistproduct(sellWell);
        break;
      case 2:  
        const discount = products.filter(product =>product.discount > 0);
        setlistproduct(discount);
        break;
      case 3:  
        const sortedProductsincrease = products.sort((a, b) => a.discount - b.discount);
        setlistproduct(sortedProductsincrease);
        break;
      case 4:  
        const sortedProductsreduce = products.sort((a, b) => b.discount - a.discount);
        setlistproduct(sortedProductsreduce);
        break;
      default: setlistproduct('f');
       
    }
  }, [loc]);
return (
  <body class='Desktop' >
    <div className='control-produvt'>
      <div className='control-1'>
        <h3 onClick={handlefilter}>Bộ lọc nâng cao</h3>
      </div>
      <div className='control-2'>
        <h3>Danh sách sản phẩm</h3>
        <div className='filter-2'>
          <h3>Sắp sếp theo</h3>
          <button onClick={() => handleproduct(2)}>khuyến mãi <FontAwesomeIcon icon={faCheck} className='icon-button' style={{display:loc === 2 ?"block":"none"}}/></button>
          <button onClick={() => handleproduct(3)}>giá cao <FontAwesomeIcon icon={faCheck} className='icon-button' style={{display:loc === 3 ?"block":"none"}}/></button>
          <button onClick={() => handleproduct(4)}>giá thấp <FontAwesomeIcon icon={faCheck} className='icon-button' style={{display:loc === 4 ?"block":"none"}}/></button>
          <div className='boss-button' onClick={handleform}>
            <button style={{backgroundColor:formproduct? "":"#E8F3F8" }}>
              <FontAwesomeIcon icon={faRectangleList} style={{color:formproduct? "#000":"#fff" }}/>
            </button>
            <button style={{backgroundColor:formproduct? "#E8F3F8":"" }}>
              <FontAwesomeIcon icon={faTable} style={{color:formproduct? "#fff":"#000" }}/>
            </button>
          </div>
        </div>
      </div>
    </div>
    <div style={{display:"flex",marginTop:"8px"}}>
      <div className='constent-filter' style={{width: filter ? "0" :"25%"}}>
        <div className='information-filter'  style={{display: filter ? "none" :"block"}}>

        </div>
      </div>
      <div className='list-product'  style={{width: filter ? "100%" :"75%"}}>
        {listproduct.sort(() => 0.5 - Math.random()).slice(0, 12).map((product) => (
          <>
            {(formproduct === true)?
              <div style={{width: filter ? "25%" :"calc(100%/3)"}}>
                <Product key={product.id} product={product}/>
              </div> 
              :
              <div style={{width: filter ? "calc(100%/3)" :"50%"}}>
                <Product1 key={product.id} product={product}/>
              </div>
            }
          </>
        ))}
        <div style={{display:"flex",margin:"auto"}}>
          <p style={{margin:"5px"}}><FontAwesomeIcon icon={faAnglesDown} /> xem thêm</p>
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
export default ProductList;


