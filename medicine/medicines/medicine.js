let fetchMedicines = async () => {
    let res = await axios.get("http://localhost:8080/api/medicines");
    renderMedicines(res.data)
}
let renderMedicines = (data) => {
    let medicinesHTML = "";
    for (let i = 0; i < data.length; i++) {
        medicinesHTML += `
            <tr>
                <td>${i + 1}</td>
                <td>${data[i].medicineName}</td>
                <td>${data[i].unit}</td>
                <td>${Number(data[i].price).toLocaleString()}</td>
                <td>${Number(data[i].stockQuantity).toLocaleString()}</td>
                <td>${data[i].description}</td>
                <td>
                <div class="actions">
                                <a href="">
                                <button  class="view">
                                        <i class="fa-regular fa-eye"></i>
                                    </button>
                                   

                                <a href="">
                                    <button class="edit">
                                        <i class="fa-solid fa-pencil"></i>
                                    </button>
                                </a> 
                                    <button  class="delete">
                                        <i class="fa-regular fa-trash-can"></i>
                                    </button>
                                </div>
                </td>
            </tr>
        `
    }
    document.querySelector(".all-medicines").innerHTML = medicinesHTML;
}
fetchMedicines();