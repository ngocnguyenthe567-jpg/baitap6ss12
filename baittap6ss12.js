let name = "";
let age = 0;

while (true) {
    let choice = +prompt(
`=== MENU CHƯƠNG TRÌNH ===
1. Nhập tên người dùng
2. Nhập tuổi người dùng
3. In tên và tuổi
4. In bảng cửu chương của một số
5. Kiểm tra số chẵn hay lẻ
6. Tính tổng từ 1 đến N
7. In các số trong một dãy
8. Kiểm tra số nguyên tố
9. Đảo ngược chuỗi
10. Thoát
--------------------------
Nhập lựa chọn của bạn:`
    );

    switch (choice) {

        case 1:
            name = prompt("Nhập tên:");
            alert("Đã lưu tên!");
            break;

        case 2:
            age = +prompt("Nhập tuổi:");
            alert("Đã lưu tuổi!");
            break;

        case 3:
            alert(`Tên: ${name}\nTuổi: ${age}`);
            break;

        case 4:
            let n = +prompt("Nhập số để in bảng cửu chương:");
            let result = "";
            for (let i = 1; i <= 9; i++) {
                result += `${n} x ${i} = ${n * i}\n`;
            }
            alert(result);
            break;

        case 5:
            let num = +prompt("Nhập số:");
            alert(num % 2 === 0 ? "Số chẵn" : "Số lẻ");
            break;

        case 6:
            let N = +prompt("Nhập N:");
            let sum = 0;
            for (let i = 1; i <= N; i++) sum += i;
            alert(`Tổng từ 1 đến ${N} là: ${sum}`);
            break;

        case 7:
            let arr = prompt("Nhập dãy số (vd: 1,2,3,4):")
                        .split(",")
                        .map(x => x.trim()); // xử lý khoảng trắng
            alert("Dãy số bạn nhập: " + arr.join(" - "));
            break;

        case 8:
            let number = +prompt("Nhập số:");
            let isPrime = true;

            if (number < 2) isPrime = false;
            else {
                for (let i = 2; i <= Math.sqrt(number); i++) {
                    if (number % i === 0) {
                        isPrime = false;
                        break;
                    }
                }
            }

            alert(isPrime ? "Là số nguyên tố" : "Không phải số nguyên tố");
            break;

        case 9:
            let str = prompt("Nhập chuỗi:");
            let reversed = str.split("").reverse().join("");
            alert("Chuỗi đảo ngược: " + reversed);
            break;

        case 10:
            alert("Thoát chương trình!");
            throw "Kết thúc chương trình";

        default:
            alert("Lựa chọn không hợp lệ!");
    }
}
