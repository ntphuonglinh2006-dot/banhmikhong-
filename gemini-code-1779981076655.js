// Dữ liệu giả lập các món bánh mì tỉnh thành
const breadData = {
    hanoi: {
        title: "Bánh Mì Dân Tổ (Hà Nội)",
        desc: "Món bánh mì đêm xếp hàng huyền thoại của thủ đô. Toàn bộ nhân gồm trứng, pate, lạp xưởng, chả... được xào chung với bơ béo ngậy tạo nên hỗn hợp sền sệt độc nhất vô nhị.",
        img: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=500&auto=format&fit=crop&q=60" // Ảnh minh họa tạm thời
    },
    haiphong: {
        title: "Bánh Mì Cay (Hải Phòng)",
        desc: "Kích thước chỉ nhỏ bằng 2 ngón tay nhưng mê hoặc thực khách nhờ lớp pate béo ngậy tự làm, nướng giòn rụm trên than hoa và chấm cùng tương ớt 'chí chương' đặc trưng cay nồng.",
        img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=500&auto=format&fit=crop&q=60"
    },
    hoian: {
        title: "Bánh Mì Phượng (Hội An)",
        desc: "Từng được cố đầu bếp Anthony Bourdain ca ngợi là 'Bánh mì ngon nhất thế giới'. Điểm nhấn nằm ở các loại nước sốt gia truyền đậm đà hòa quyện cùng các loại thịt xá xíu, pate thơm nức.",
        img: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=500&auto=format&fit=crop&q=60"
    },
    saigon: {
        title: "Bánh Mì Huỳnh Hoa (Sài Gòn)",
        desc: "Ổ bánh mì 'ô dề' nặng trĩu tay với các lớp nhân dày đặc xếp chồng lên nhau: từ pate siêu béo, bơ vàng óng, đến hàng loạt loại chả, thịt nguội và đồ chua giải ngấy.",
        img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&auto=format&fit=crop&q=60"
    }
};

// Hiệu ứng ban đầu khi load trang (Intro)
window.addEventListener('DOMContentLoaded', () => {
    // Cho bản đồ hiện ra mượt mà
    gsap.from("#vietnam-map", { opacity: 0, scale: 0.9, duration: 1, ease: "power2.out" });
    
    // Cho các nút Pin nảy lên lần lượt (Hiệu ứng Staggered Bounce)
    gsap.from(".pin", { 
        opacity: 0, 
        y: -50, 
        duration: 0.6, 
        stagger: 0.2, 
        ease: "bounce.out",
        delay: 0.5 
    });
});

// Xử lý sự kiện click vào nút Pin
const pins = document.querySelectorAll('.pin');
const infoPanel = document.getElementById('info-panel');
const mapSection = document.querySelector('.map-section');

pins.forEach(pin => {
    pin.addEventListener('click', () => {
        const province = pin.getAttribute('data-province');
        const data = breadData[province];

        if (data) {
            // 1. Cập nhật nội dung bảng thông tin
            document.getElementById('food-title').innerText = data.title;
            document.getElementById('food-desc').innerText = data.desc;
            document.getElementById('food-img').src = data.img;

            // 2. Animation: Đẩy bản đồ sang trái và đẩy bảng thông tin từ phải vào
            gsap.to(mapSection, { x: "-20%", duration: 0.5, ease: "power2.out" });
            gsap.to(infoPanel, { right: "0%", duration: 0.5, ease: "power2.out" });

            // 3. Hiệu ứng chữ và ảnh xuất hiện từ từ (Staggered)
            gsap.fromTo("#food-img", { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.4, delay: 0.3 });
            gsap.fromTo([ "#food-title", "#food-desc" ], 
                { opacity: 0, y: 20 }, 
                { opacity: 1, y: 0, duration: 0.4, stagger: 0.1, delay: 0.4 }
            );
        }
    });
});

// Xử lý nút Đóng bảng thông tin
document.getElementById('close-panel').addEventListener('click', () => {
    // Đẩy bảng thông tin ra ngoài và đưa bản đồ về lại chính giữa
    gsap.to(mapSection, { x: "0%", duration: 0.5, ease: "power2.inOut" });
    gsap.to(infoPanel, { right: "-50%", duration: 0.5, ease: "power2.inOut" });
});