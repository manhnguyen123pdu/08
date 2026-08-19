let createMedicine = async() =>{
    let medicineName = document.querySelector(".medicine_name").value;
    let unit = document.querySelector(".unit").value;
    let price = document.querySelector(".price").value;
    let stock = document.querySelector(".stock").value;
    let description = document.querySelector(".description").value;

    let medicine = {
        medicineName,
        unit,
        price:parseFloat(price),
        stockQuantity:parseInt(stock),
        description
    }
    try {
        console.log(medicine)
        axios.post("http://localhost:8080/api/medicines", medicine);
        alert("Thêm mới thành công");
        window.location.href = "../medicines/medicine.html"
    } catch (error) {
        alert("Thêm thất bại")
    }
}