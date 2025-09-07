var siteName = document.getElementById("siteName");  
var siteUrl = document.getElementById("siteUrl");  

var productList = [];

if(localStorage.getItem("allProducts")){
productList= JSON.parse(localStorage.getItem("allProducts"));
displayAll()
}

 



function addProducts() {


    var product = {
        name: siteName.value,
        url: siteUrl.value
    };


    if (siteName.value.trim().length < 3 || !isValidUrl(siteUrl.value)) {
        document.getElementById("validationModal").style.display = "block";
        return;
    }


    
    productList.push(product);
    console.log(productList);


    displayAll();
    resetAll();
    localStorage.setItem("allProducts" , JSON.stringify(productList)) ;
}


function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}



function closeModal() {
    document.getElementById("validationModal").style.display = "none";
}



function resetAll() {
    siteName.value = "";
    siteUrl.value = "";
    siteName.classList.remove("is-valid", "is-invalid");
    siteUrl.classList.remove("is-valid", "is-invalid");
}

function displayAll() {
    var cartona = "";

    for(var i = 0; i < productList.length; i++) {
        cartona += `<tr>
            <td>${i + 1}</td>
            <td>${productList[i].name}</td>
            <td><a href="${productList[i].url}" target="_blank"><button class="visit-btn"><i class="fa-solid fa-eye"></i>  Visit</button></a></td>
            <td><button class="delete-btn" onclick="deleteProduct(${i})"><i class="fa-solid fa-trash"></i> Delete</button></td>
        </tr>`;
    }

    document.getElementById("tableBody").innerHTML = cartona;
}




function deleteProduct(index) {
    productList.splice(index, 1); 
      localStorage.setItem("allProducts", JSON.stringify(productList));
    displayAll(); 
}



window.addEventListener("load", function () {
    siteName.value = "";
    siteUrl.value = "";

    document.getElementById("validationModal").style.display = "none";
});




var productRegex={

nameRegex : /^[\p{L}\s]{3,50}$/u ,
urlRegex : /^(https?:\/\/)([\w-]+\.)+[\w-]{2,}(\/[\w\-._~:/?#[\]@!$&'()*+,;=]*)?$/

}




function productValidation(regex , productInputElement){


if (regex.test(productInputElement.value)) {
    productInputElement.classList.add("is-valid");
    productInputElement.classList.remove("is-invalid");
} else {
    productInputElement.classList.remove("is-valid");
    productInputElement.classList.add("is-invalid");
}




}








