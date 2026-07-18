// button
let addProduct = document.getElementById("addProduct")
let updateproduct = document.getElementById("updateproduct")

// inputs
let productName = document.getElementById("productName")
let productPrice = document.getElementById("productPrice")
let productCategory = document.getElementById("productCategory")
let productDescription = document.getElementById("productDescription")
let productImage = document.getElementById("productImage")
let productSearch = document.getElementById("search")

// console.log(productName, productPrice, productCategory, productDescription, productImage)

let index = 0


let productList = []



if (JSON.parse(localStorage.getItem("productsContainer")) !== null) {
    productList = JSON.parse(localStorage.getItem("productsContainer")
    )

    displayData()
}





// arr=[1,2,3]

// arr[1]


addProduct.onclick = function () {

    // console.log()

    if (validationName() == true &&
        validationPrice() == true &&
        validationCategory() == true &&
        validationDescription() == true &&
        validationImage() == true

    ) {



        let product = {
            name: productName.value,
            price: productPrice.value,
            category: productCategory.value,
            description: productDescription.value,
            image: productImage.files[0]?.name ? `img/${productImage.files[0]?.name}` : "img/Image-not-found.png",
        }


        // if(){
        //     dfdfgdfg
        // }
        // else{

        // }
        // conditon?True:false



        productList.push(product)



        localStorage.setItem("productsContainer", JSON.stringify(productList))

        displayData()


        ClearForm()


        console.log(productList)


    }


}


function ClearForm() {
    productName.value = null
    productPrice.value = null
    productCategory.value = null
    productDescription.value = null
    productImage.value = null



    productName.classList.remove("is-valid")
    productPrice.classList.remove("is-valid")
    productDescription.classList.remove("is-valid")
    productCategory.classList.remove("is-valid")
    productImage.classList.remove("is-valid")

}


// [{},{},{}]

function displayData() {

    let cartona = ""

    for (let i = 0; i < productList.length; i++) {
        cartona = cartona + `
          <tr>
                    <td>${i}</td>
                    <td>${productList[i].name}</td>
                    <td>${productList[i].price}</td>
                    <td>${productList[i].category}</td>
                    <td>${productList[i].description}</td>
                    <td><img src="${productList[i].image}" alt="" width="100"></td>
                    <td>
                        <button class="update btn btn-success" onclick="setFormupdate(${i})">update</button>
                        <button class="delete btn btn-danger" onclick="deleteItem(${i})">delete</button>
                    </td>
                </tr>
        
        `


    }


    // cartona= tr tr tr

    document.getElementById("tableData").innerHTML = cartona
}


// arr=[1,2,3]

// console.log(arr[1])



function deleteItem(index) {
    productList.splice(index, 1)


    localStorage.setItem("productsContainer", JSON.stringify(productList))



    displayData()

    console.log(productList)
}



function search() {
    // console.log(productSearch.value)

    let productValue = productSearch.value




    let cartona = ""

    for (let i = 0; i < productList.length; i++) {

        if (productList[i].name.toLowerCase().trim().includes(productValue.toLowerCase().trim())) {

            cartona = cartona + `
          <tr>
                    <td>${i}</td>
                    <td>${productList[i].name}</td>
                    <td>${productList[i].price}</td>
                    <td>${productList[i].category}</td>
                    <td>${productList[i].description}</td>
                    <td><img src="${productList[i].image}" alt="" width="100"></td>
                    <td>
                        <button class="update" onclick="setFormupdate(${i})">update</button>
                        <button class="delete" onclick="deleteItem(${i})">delete</button>
                    </td>
                </tr>
        
        `





        }


    }


    // cartona= tr tr tr

    document.getElementById("tableData").innerHTML = cartona

}



function setFormupdate(indexElement) {
    // alert(indexElement)

    // console.log(productList[indexElement])
    productName.value = productList[indexElement].name
    productPrice.value = productList[indexElement].price
    productCategory.value = productList[indexElement].category
    productDescription.value = productList[indexElement].description





    addProduct.classList.add("hide")
    updateproduct.classList.remove("hide")




    index = indexElement

}




function updateData() {
    let product = {
        name: productName.value,
        price: productPrice.value,
        category: productCategory.value,
        description: productDescription.value,
        image: productImage.files[0]?.name ? `img/${productImage.files[0]?.name}` : "img/Image-not-found.png",
    }


    productList.splice(index, 1, product)

    localStorage.setItem("productsContainer", JSON.stringify(productList))

    displayData()
    ClearForm()

}


// let regex = /^(002|\+2)?01[0125][0-9]{8}$/

// let text = productName.value

// if (regex.test(text)==true){

// }else{

// }


function validationName() {
    let text = productName.value


    let regex = /^[A-Z][a-z]{3,8}$/

    let msgName = document.getElementById("msgName")

    if (regex.test(text) == true) {
        // console.log("match")

        productName.classList.add("is-valid")
        productName.classList.remove("is-invalid")
        msgName.classList.add("d-none")
        return true
    }
    else {
        // console.log("not match")
        productName.classList.add("is-invalid")
        productName.classList.remove("is-valid")
        msgName.classList.remove("d-none")
        return false
    }






}



function validationPrice() {
    let text = productPrice.value

    let regex = /^[0-9]{2,5}$/

    let msgPrice = document.getElementById("msgPrice")

    if (regex.test(text) == true) {
        // console.log("match")

        productPrice.classList.add("is-valid")
        productPrice.classList.remove("is-invalid")
        msgPrice.classList.add("d-none")
        return true
    }
    else {
        // console.log("not match")
        productPrice.classList.add("is-invalid")
        productPrice.classList.remove("is-valid")
        msgPrice.classList.remove("d-none")
        return false

    }






}



function validationCategory() {
    let text = productCategory.value

    let regex = /^tv|phone|electronics|screens$/i

    let msgCategory = document.getElementById("msgCategory")

    if (regex.test(text) == true) {
        // console.log("match")

        productCategory.classList.add("is-valid")
        productCategory.classList.remove("is-invalid")
        msgCategory.classList.add("d-none")
        return true
    }
    else {
        // console.log("not match")
        productCategory.classList.add("is-invalid")
        productCategory.classList.remove("is-valid")
        msgCategory.classList.remove("d-none")
        return false

    }

}




function validationDescription() {
    let text = productDescription.value

    let regex = /^.{3,}$/m

    let msgDescription = document.getElementById("msgDescription")

    if (regex.test(text) == true) {
        // console.log("match")

        productDescription.classList.add("is-valid")
        productDescription.classList.remove("is-invalid")
        msgDescription.classList.add("d-none")
        return true
    }
    else {
        // console.log("not match")
        productDescription.classList.add("is-invalid")
        productDescription.classList.remove("is-valid")
        msgDescription.classList.remove("d-none")
        return false

    }

}
function validationImage() {
    let text = productImage.value

    let regex = /^.{1,}\.(png|jpeg|svg|jpg|avif)$/

    let msgImage = document.getElementById("msgImage")

    if (regex.test(text) == true) {
        // console.log("match")

        productImage.classList.add("is-valid")
        productImage.classList.remove("is-invalid")
        msgImage.classList.add("d-none")
        return true
    }
    else {
        // console.log("not match")
        productImage.classList.add("is-invalid")
        productImage.classList.remove("is-valid")
        msgImage.classList.remove("d-none")
        return false

    }

}