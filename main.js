
let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let amount = document.getElementById('amount');
let category = document.getElementById('category');


let mode = 'create';
let temp; // the index of the item that'll be updated



// get total price

function getTotalPrice(){
    if(+price.value != '' && +price.value != 0){
        total.innerHTML = (+price.value + +taxes.value + +ads.value)
        - +discount.value;
        total.style.background = 'green';
    }
    else{
        total.innerHTML = '';
        total.style.background = '#aa0000';
    }
    
}

// create an object/item and save it to localStorage

let data;

if(localStorage.products != null){
    data = JSON.parse(localStorage.products);
}else{
    data = [];
}

function createItem(){

    if(title.value != '' && price.value != '' && category.value != ''
        && amount.value < 100
    ){

        let newItem = {
            title: title.value,
            price: price.value,
            taxes: taxes.value,
            ads: ads.value,
            discount: discount.value,
            amount: amount.value,
            category: category.value,
            total: total.innerHTML,
        }


        if(mode === 'create'){
            
            for(let i = 0; i < amount.value; i++){
                data.push(newItem);
                localStorage.products = JSON.stringify(data);
            }
        
            if(data.length > 0){
                document.getElementById("delete").classList.remove("hide");
            } 
            else
            {
                document.getElementById("delete").classList.add("hide");
            }
        }else if (mode === 'update'){
            data[temp] = newItem;
            displayObjects();
            console.log("Update index : " + temp);
        }

        clearPrevInputs();
    }

    
    displayObjects();
}



function clearPrevInputs(){
    title.value = "";
    price.value = "";
    taxes.value = "";
    ads.value = "";
    discount.value = "";
    total.innerHTML = "";
    amount.value = "";
    category.value = "";
}


// read an object/display





function displayObjects(){
    let table = '';

    for(let i = 0; i < data.length; i++){
        table += `<tr>
                    <td>${i+1}</td>
                    <td>${data[i].title}</td>
                    <td>${data[i].price}</td>
                    <td>${data[i].taxes}</td>
                    <td>${data[i].ads}</td>
                    <td>${data[i].discount}</td>
                    <td>${data[i].total}</td>
                    <td>${data[i].category}</td>
                    <td><button onclick="update(${i})" id="update">UPDATE</button></td>
                    <td><button onclick="deleteItem(${i})" id="delete">DELETE</button></td>
                </tr>`;
    }


    document.getElementById('tbody').innerHTML = table;
    
}

displayObjects();



// delete an object/item

function deleteItem(i){
    data.splice(i,1);
    localStorage.removeItem("products", "JSON.stringify(data[i])");
    displayObjects();
}



let delAll = document.getElementById("delete");
let tbody = document.getElementById("tbody");


function deleteAll(){
    localStorage.clear();
    data.splice(0);
    displayObjects();
}



// update

function update(i){
    title.value = data[i].title;
    price.value = data[i].price;
    taxes.value = data[i].taxes;
    ads.value = data[i].ads;
    discount.value = data[i].discount;
    getTotalPrice();
    amount.style.display = "none";
    category.value = data[i].category;
    
    let create = document.getElementById("create");
    create.innerHTML = "Update";

    mode = 'update';
    temp = i;
}




// Watch form vid #74 cuz there's an error
// el error eno kol ma badoos 3ala zorar el delete, bey-display 
// items zeyada 3ala el already mawgodeen badal ma yemsa7hom el awel 
// w ba3den ye3mel display


// search
let searchBar = document.getElementById('search-bar');
let searchMode; // = 'Title';

function getSearchMode(id){
    searchMode = id;

    if(id == 'title'){
        searchBar.placeholder = "Search by title";
    }
    else{
        searchBar.placeholder = "Search by category";
    }

    searchBar.focus();
    displayObjects();
    searchBar.value = '';
}


function searchData(value){

    let table = '';

    for(let i = 0; i < data.length; i++){

        if(searchMode == 'title'){
                if(data[i].title.toLowerCase().includes(value.toLowerCase())){
                    table += `<tr>
                        <td>${i+1}</td>
                        <td>${data[i].title}</td>
                        <td>${data[i].price}</td>
                        <td>${data[i].taxes}</td>
                        <td>${data[i].ads}</td>
                        <td>${data[i].discount}</td>
                        <td>${data[i].total}</td>
                        <td>${data[i].category}</td>
                        <td><button onclick="update(${i})" id="update">UPDATE</button></td>
                        <td><button onclick="deleteItem(${i})" id="delete">DELETE</button></td>
                    </tr>`;
            }
        }
        else{
            if(data[i].category.toLowerCase().includes(value.toLowerCase())){
                table += `<tr>
                    <td>${i+1}</td>
                    <td>${data[i].title}</td>
                    <td>${data[i].price}</td>
                    <td>${data[i].taxes}</td>
                    <td>${data[i].ads}</td>
                    <td>${data[i].discount}</td>
                    <td>${data[i].total}</td>
                    <td>${data[i].category}</td>
                    <td><button onclick="update(${i})" id="update">UPDATE</button></td>
                    <td><button onclick="deleteItem(${i})" id="delete">DELETE</button></td>
                </tr>`;
            }
        }

    }

    

    document.getElementById('tbody').innerHTML = table;

}




if(searchMode === 'Title'){
    for(let i = 0; i < data.length; i++){
        if(data[i].title == title.value){
            // code that will run
        }
    }
}else{ // if searchMode == 'category'
    for(let i = 0; i < data.length; i++){
        if(data[i].category == category.value){
            // code that will run
        }

    }
}




// data validation
