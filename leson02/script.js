// hiển thị thông tin console
console.log('hello world');
//hiển thị hộp thoại thông báo (popup)
alert("chào mừng các bạn đến với lớp TP-JSA23!")

//biến - lưu trữ dữ liệu và có thể thay đổi giá trị quá trình thực hiện
// JS cung cấp 3 từ khóa thường gặp để khai báo biến
//khai báo biến = var
var fullName = "  ";
// khai báo = let
let age = 28;
// hiện thị thông tin
console.log("họ và tên:", fullName);
console.log(`tuổi: ${age}`);
age = 18
console.log("tuổi mới :", age);

const PI = 3.14159;
const SCHOOL_NAME ="MINDX Technology School";
console.log("giá trị của PI",PI);
console.log("tên trường đang học:",SCHOOL_NAME);

let firstName ="Đặng "
let lastName = "An "
// nối chuỗi + hoặc `${}`
let full_name = firstName + " " + lastName;//Đặng An
let full_name_concat = firstName.concat(" ", lastName)
console.log(full_name);
console.log(full_name_concat);
//lấy độ dài của chuỗi 
console.log(full_name.length);
// chuyển đổi thành chữ hoa
let upperStr = full_name.toUpperCase()
console.log(upperStr);
// chuyển đổi thành chữ thường
let lowerStr = full_name.toLowerCase()
console.log(lowerStr);
 // kiểu số 
 let height = 1.75;
 let infinityValue = Infinity;
 let notANumber = NaN;

 // kiểu logic
 let íGraduated = falese;

 let selectedStudent = null; //null
 let phoneNumber; //undefined

 let numbers = [1,3,5,7,9,10,12,15,16]
 let subjects = ['toán','lý','hóa','sinh']

 console.log(number);
  console.log(subjects);
  console.log(number[number.length-1]);

  //xác định kiểu dữ liệu typeof
   console.log(typeof number);
  console.log(typeof subjects);
  
  // hàm (function) - hàm xử lý dữ liệu
  function sayHello() {
    console.log("xin chào JSA23!!!")
  }

  // lời gọi hàm
  sayHello();

  // hàm có chứa tham số
  function calculateSum(a,b) {
     console.log(a + b);
  }

  calculateSum(5, 6);

  // hàm có giá trị trả về - return
  function kiemtrachanle(number) {
    if(number % 2 == 0) {
        return " số chẵn";
    } else {
         return " số lẻ";
    }
  }
  let result = kiemtrachanle(8)
   console.log(result);
  
let total = 10;
total += 5; // total = total + 5
// tăng hoặc giảm giá trị
total ++;
total --;

console.log(true && true)
console.log(true || true)
console.log(!false)

console.log(5 == "5"); // so sánh sau khi chuyển đổi kiểu dữ liệu
console.log(5 === "5"); // khác kiểu dữ lệu

// hàm nặc danh (hàm ẩn danh) - hàm ko có tên đc đặt trực tiếp sau
const functionName = function() {};

const multiply = function(a, b) {
    return a * b;
}
// hàm nặc danh thường đc gán cho 1 biến , truyền làm tham số cho 1 hàm khác
// hoặc sử dụng hàm sử lý sự kiện 

// hàm mũi tên (Arrow function)
const tenham = (thamSo1,thamSo2) => {
    // các câu lệnh xử lý
    return ketQua;
}
const multiArrow = (a, b) => {a* b;}

// câu đièu kiện
// câu diều kiện dạng thiếu  - câu điều kiện if
let learnerAge = 17
if(learnerAge  < 18) {
    console.log(" bạn chx đuẻ tuổi!!!!!")
}

// câu điều kiện dạnh đủ - câu đièu kiện if ... else
    let number = 12;
    if (number % 2 === 0) {
        console.log(number, " là số chẵn");
    } else {
        console.log(number, " là số lẻ");
    }

// câu điều kiện đa nhánh - if ... else if ... else
    let score = 9;
    if(score < 0 || score > 10) {
    console.log(" ko hợp lệ")
    } else if(score < 5) {
     console.log(" xếp loại: yếu")
    } else if(score < 6.5) {
     console.log(" xếp loại: tb")
    } else if(score < 8) {
     console.log(" xếp loại: khá")
    } else {
     console.log(" xếp loại: giỏi")
    }

    // toán tử 3 ngôi
    let evenOrOdd = number % 2 === 0 ? "số chắn" : "số lẻ";
    console.log(`${number} là ${evenOrOdd}`);


// vòng lặp
// vòng lặp for for(khởi tạo;điều kiện; cập nhật)
for(let i = 0; i < 10; 1++) {
    console.log("lần thứ:",i);
}
// vòng lặp while
let count = 1;
while(count <= 10) {
    console.log(" giá trị count", count);
    count++;
}

//vòng lặp do ... while
// thực hiện khối lệnh ít nhất 1 lần
let counter = 1;
do{
    console.log("giá trị counter:", counter);
    counter++
} while(counter <= 3)