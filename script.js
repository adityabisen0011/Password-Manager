let passwords = JSON.parse(localStorage.getItem("passwords")) || [];


function addPassword(){

    let site = document.getElementById("site").value;
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;


    if(site=="" || username=="" || password==""){
        alert("Fill all fields");
        return;
    }


    let data = {
        site:site,
        username:username,
        password:password
    };


    passwords.push(data);

    localStorage.setItem(
        "passwords",
        JSON.stringify(passwords)
    );


    displayPasswords();


    document.getElementById("site").value="";
    document.getElementById("username").value="";
    document.getElementById("password").value="";
}



function displayPasswords(){

    let list = document.getElementById("passwordList");

    list.innerHTML="";


    passwords.forEach((item,index)=>{

        list.innerHTML += `

        <tr>
        <td>${item.site}</td>

        <td>${item.username}</td>

        <td>
        <input type="password" value="${item.password}" id="pass${index}" readonly>
        <button onclick="showPassword(${index})">
        👁
        </button>
        </td>


        <td>
        <button class="delete"
        onclick="deletePassword(${index})">
        Delete
        </button>
        </td>

        </tr>

        `;
    });

}



function showPassword(index){

    let pass = document.getElementById("pass"+index);

    if(pass.type==="password"){
        pass.type="text";
    }
    else{
        pass.type="password";
    }

}



function deletePassword(index){

    passwords.splice(index,1);

    localStorage.setItem(
        "passwords",
        JSON.stringify(passwords)
    );

    displayPasswords();

}


displayPasswords();