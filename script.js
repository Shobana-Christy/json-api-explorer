/*1. Fetch and Display Posts 
● Use fetch() to retrieve a list of posts from 
https://jsonplaceholder.typicode.com/posts 
● Convert the response to JSON 
● Dynamically render the post titles and bodies inside the #postList div 

2. Create and Send a New Post 
● Add a form with title and body fields 
● Use fetch() with the POST method to send the data as JSON to the API 
● Show a confirmation message with the response data 

3. Add Loading and Error States 
● Show a “Loading…” message while the fetch is in progress 
● Display an error message if the fetch fails 
Deliverables: 
1 
● A working fetch call that loads and displays posts 
● A functional form that submits data via POST 
● Error handling and user feedback (e.g., loading spinner or error messages) 
● Clean and well-commented JavaScript code 
�
�
 Extensions 
● Allow users to delete posts using a DELETE request 
● Allow users to filter posts by keyword using an input field 
○ Use async/await instead of .then()*/


const fetchBtn = document.getElementById("fetchButton");
const postLst = document.getElementById("postList");
const titleInput = document.getElementById("titleInput");
const bodyInput = document.getElementById("bodyInput");
const form = document.getElementById("postForm")
const submitBtn = form.querySelector('button[type="submit"]');
const formSuccess = document.getElementById('formSuccess');
const formError = document.getElementById('formError');
// const filterDiv = document.getElementById("filterDiv");

fetchBtn.addEventListener('click', function (event) {

    postLst.innerText = "Loading";

    fetch("https://jsonplaceholder.typicode.com/posts", {
        method: 'GET'
    }).then(response => {
        if(response.ok) {
            // filterDiv.innerHTML = '<input type="text" name="filter" id="filter">';
            const json = response.json();
            json.then(data => {
                let output = "<table class='list' id='postsTable'>";
                output += "<tr>";
                output += "<th class='title'>Title</th>";
                output += "<th class='title'>Body</th>";
                output += "</tr>";
                output += "</table>";
                postLst.innerHTML = `${output}`;
                data.forEach(post => {
                    addPost(post);
                });
            });
        } else {
            error.innerText = "Oops!, something wrong happened.";
            postLst.innerText = "";
        }
    }).catch(error => {
        error.innerText = "Oops!, something wrong happened.";
        postLst.innerText = "";
    }).finally(() => {
        //postLst.innerText = "";
    });
});

function addPost(post) {
    const tr = createElement("tr");
    const titleTd = createElement("td");
    titleTd.textContent = post.title;
    const bodyTd = createElement("td");
    bodyTd.textContent = post.body;
    const deleteBtn = createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.id = `${post.id}`;
    deleteBtn.addEventListener("click", deletePost);
    tr.appendChild(titleTd);
    tr.appendChild(bodyTd);
    tr.appendChild(deleteBtn);
    const table = document.getElementById("postsTable");
    table.appendChild(tr);
}

function deletePost(clickEvent) {
    const postId = clickEvent.target.id;
    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`, {
        method: 'DELETE'
    }).then(response => {
        if(response.ok) {
            error.innerText = "Deleted";
        } else {
            error.innerText = "Oops!, something wrong happened.";
        }
    });
}

submitBtn.addEventListener('click', function (event) {
    let titleText = titleInput.value.trim();
    let bodyText = bodyInput.value.trim();
    let dataJson = {
        "title": titleText,
        "body": bodyText
    };
    // to stop the form to be submitted
    event.preventDefault();
    event.stopPropagation();

    // post the form data in json format
    fetch("https://jsonplaceholder.typicode.com/posts", {
        method: 'POST',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(dataJson)
    })
        .then(response => {
            if (response.ok) {
                formSuccess.innerText = "Success";

            } else {
                formError.innerText = "Error, cannot create";
            }
        });
});

function createElement(element) {
    return document.createElement(element);
}