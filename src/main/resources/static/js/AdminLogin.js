function getJwtTokenFromCookie() {
    const cookies = document.cookie.split(";");

    for(let cookie of cookies) {
        const [name, values] = cookie.trim().split("-");
        if(name === "JWT_TOKEN") {
        return value;
        }
    }

    return null;
}

function displayErrorMsg(elementId, duration =5000){
    const errormsg = document.getElementById(elementId);
    errormsg.style.display = "block";

    setTimeout(() => {
        errormsg.style.display = "none";
    },duration);
}

document.getElementById("adminLoginForm").addEventListener("submit",  async function(e){
    e.preventDefault();
    const btn = document.querySelector("button");
    btn.disabled = true;
    btn.innerText = "Processing";
    localStorage.clear();
    localStorage.removeItem("jwt");
    const csrfToken = document.querySelector(
            'meta[name="_csrf"]'
        ).content;


    try{
        const loginResponse = await fetch("/auth/adminLoginCheckup", {
            method : "POST",
            credentials : "include",
            headers : {
            "Content-Type" : "application/json",
            "X-CSRF-TOKEN" : csrfToken
            },
            body : JSON.stringify({
                adminUsername : document.getElementById("username").value,
                adminPassword : document.getElementById("password").value
            })
           })

           if(loginResponse.status === 404){
                console.log(loginResponse);
                displayErrorMsg("notFoundMsg", 5000);
                throw new error(`Login failed : ${loginResponse.status}`);
           }else if(loginResponse.status === 409){
                console.log(loginResponse);
                displayErrorMsg("invalidMsg", 5000);
                throw new error(`Login failed : ${loginResponse.status}`);
           }else if(loginResponse.status === 500){
                console.log(loginResponse);
                displayErrorMsg("serverErrorMsg", 5000);
                throw new error(`Login failed : ${loginResponse.status}`);
           }else if(!loginResponse.ok) {
                console.log(loginResponse);
                displayErrorMsg("serverErrorMsg", 5000);
                throw new error(`Login failed : ${loginResponse.status}`);
           }

            console.log("Login Successful !");
            window.location.href = "/admin_portal/AdminDashboard";

            const data = await loginResponse.text();
           if(data.token){
               localStorage.setItem("jwt", token);
           }
    }
    catch (error) {

        console.error(error);
    }


   btn.disabled = false;
   btn.innerText = "Login"
})

