const cl = console.log;
const spinner = document.getElementById('spinner')
const inputform = document.getElementById('inputform')
const title = document.getElementById('title')
const body = document.getElementById('body')
const userId = document.getElementById('userId')
const Addpost = document.getElementById('Addpost')
const Updatepost = document.getElementById('Updatepost')




let base_url = `https://crud-b-21-default-rtdb.asia-southeast1.firebasedatabase.app`
let postArr =[]

function snackbar(msg,icon){
    swal.fire({
        title : msg,
        icon : icon,
        timer : 3000
    })
}

function getconfirmation(msg){
  return  Swal.fire({
    title: msg,
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!"
    })
}


function fetchposts(){
    spinner.classList.remove('d-none')

    let post_url =`${base_url}/posts.json`
    fetch(post_url,{
        method : 'GET',
        body : null,
        headers :{
            "content-type" : "Application/json",
            Auth : 'TOKEN js'
        }
    })
    .then((res) =>{
        return res.json()
    })
    .then((data)=>{
        // cl(data)
        for (const key in data) {
          postArr.unshift({...data[key],id : key})
        }
        createPostcards(postArr)
    })
    .catch((err) =>{
        snackbar(err,'error')
    })
    .finally(()=>{
        spinner.classList.add('d-none')
    })
}

fetchposts()

function createPostcards(arr){
    let result = ``
    arr.forEach(ele => {
        result+=`<div class="col-md-6 my-4" id='${ele.id}'>
                <div class="card h-100">
                    <div class="card-header font-italic text-center">
                        <h2>${ele.title}</h2>
                    </div>
                    <div class="card-body">
                        <p>${ele.body}</p>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button data-action="editbtn" class="btn btn-sm btn-success" >Edit</button>
                        <button data-action="removebtn" class="btn btn-sm btn-danger" >Remove</button>

                    </div>
                </div>
            </div>`
    });
    const cardcontainer = document.getElementById('cardcontainer')
    cardcontainer.innerHTML = result
}

function onsubmithandl(ele){
    spinner.classList.remove('d-none')

    ele.preventDefault()

    let newPost ={
        title : title.value,
        body : body.value,
        userId : userId.value
    }

    let post_url = `${base_url}/posts.json`

    fetch(post_url,{
        method : 'POST',
        body : JSON.stringify(newPost),
        headers : {
            "content-type" : "Application/json",
            Auth : "Token js"
        }
    })
    .then((res) =>{
        return res.json()
    })
    .then((res) =>{
        newPost.id = res.name
        CreateNewPost(newPost)
    })
    .catch((err)=>{
        snackbar(err,'error')
    })
    .finally(()=>{
        spinner.classList.add('d-none')
    })
}
function CreateNewPost(res){
    let div = document.createElement('div')
    div.className = `col-md-6 my-4`
    div.id = res.id

    div.innerHTML =` <div class="card h-100">
                    <div class="card-header font-italic text-center">
                        <h2>${res.title}</h2>
                    </div>
                    <div class="card-body">
                        <p>${res.body}</p>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button data-action="editbtn" class="btn btn-sm btn-success" >Edit</button>
                        <button data-action="removebtn" class="btn btn-sm btn-danger">Remove</button>

                    </div>
                </div>`
    
    const cardcontainer = document.getElementById('cardcontainer')
    cardcontainer.prepend(div)
    inputform.reset()
    snackbar(`The New Post With Id ${res.id} Is Added Successfull`,'success')
}

function onEdit(id){
    spinner.classList.remove('d-none')

    let editId = id
    localStorage.setItem('EditId',editId)
    let editURL = `${base_url}/posts/${editId}.json`

    fetch(editURL,{
        method :'GET',
        body : null,
        headers : {
            "content-type" : "Application/json",
            Auth : "TOKEN JS"
        }
    })
    .then((res)=>{
        return res.json()
    })
    .then((data)=>{
        PatchData(data)
    })
    .catch((err) =>{
        snackbar(err,'error')
    })
    .finally(()=>{
        spinner.classList.add('d-none')
    })
}
function PatchData(data){
    title.value = data.title
    body.value = data.body
    userId.value = data.userId

    Addpost.classList.add('d-none')
    Updatepost.classList.remove('d-none')

    inputform.scrollIntoView({
        behavior : 'smooth',
        block : 'start'
    })


}
function onupdatehandl(){
    spinner.classList.remove('d-none')

    let updatId = localStorage.getItem('EditId')

    let updateUrl = `${base_url}/posts/${updatId}.json`

    let updatePost ={
        title : title.value,
        body : body.value,
        userId : userId.value,
        id : updatId
    }
    fetch(updateUrl,{
        method:'PUT',
        body : JSON.stringify(updatePost),
        headers :{
            "content-type" : "Application/json",
            Auth : "TOKEN"
        }

    })
    .then((res)=>{
        return res.json()
    })
    .then((data)=>{
        updateONUI(data)
    })
    .catch((err)=>{
        snackbar(err,'error')
    })
    .finally(()=>{
        spinner.classList.add('d-none')
    })
}

function updateONUI(res){
    let div = document.getElementById(res.id)
    div.innerHTML  = `<div class="card h-100">
                    <div class="card-header font-italic text-center">
                        <h2>${res.title}</h2>
                    </div>
                    <div class="card-body">
                        <p>${res.body}</p>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button data-action="editbtn" class="btn btn-sm btn-success" >Edit</button>
                        <button data-action="removebtn" class="btn btn-sm btn-danger">Remove</button>

                    </div>
                </div>`

    inputform.reset()
    Addpost.classList.remove('d-none')
    Updatepost.classList.add('d-none')
    
    div.scrollIntoView({
        behavior : 'smooth',
        block : 'center'
    })

    div.classList.add('highlight')

    setTimeout(() => {
        div.classList.remove('highlight')
    },4000 );

}

function onRemove(id){

    let removeId = id

    getconfirmation(`Are You Sure You Want To Remove Post With Id ${removeId} ?`)
    .then((result) => {
     if (result.isConfirmed){
        spinner.classList.remove('d-none')
        
        localStorage.setItem('RemoveId',removeId)
        
        let removeURL = `${base_url}/posts/${removeId}.json`

        fetch(removeURL,{
            method : 'DELETE',
            body : null,
            headers :{
                "content-type" : "Application/json",
                Auth : "TOKEN JS"
            }
        })
        .then((res) =>{
            return res.json()
        })
        .then((data) =>{
            removeOnui(id)
        })
        .catch((err)=>{
            snackbar(err,'error')
        })
        .finally(()=>{
            spinner.classList.add('d-none')
        })
     }
    })

}

function removeOnui(id){
    document.getElementById(id).remove()

    snackbar(`The Post With Id ${id} Is Removed`,'success')
}




inputform.addEventListener('submit',onsubmithandl)
Updatepost.addEventListener('click',onupdatehandl)
const cardcontainer = document.getElementById('cardcontainer')
cardcontainer.addEventListener('click',function(eve){
    let btn = eve.target.closest('button')
    let id = btn.closest('.col-md-6').id

    let action = btn.dataset.action
    if(action == 'editbtn'){
        onEdit(id)
    }else if(action == 'removebtn'){
        onRemove(id)
    }

})
