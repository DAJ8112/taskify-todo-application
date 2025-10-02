async function signup(e) {
    e?.preventDefault();
    try{
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        console.log(name,email,password);

        const response = await axios.post(
            "http://localhost:3000/user/signup",
            {
                name,
                email,
                password
            },
            {
                headers: {"Content-Type": "application/json"}
            }
        );

        console.log(response.data);
        alert(response.data.message);
        window.location.href = "./public/signin.html";
    } catch (error) {
        console.log(error.message);
    }
}

async function signin(e) {
    e?.preventDefault();
    try {
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        const response = await axios.post(
            "http://localhost:3000/user/signin",
            {
                "email": email,
                "password": password
            },
            {
                headers: {"Content-Type": "application/json"}
            }
        )
        const token = response.data.token;
        localStorage.setItem("token", token);
        alert("signedin")
        window.location.href = "./home.html"
    } catch (error) {
        console.log(error.message);
    }
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("signup-form")?.addEventListener("submit", signup);
  document.getElementById("signin-form")?.addEventListener("submit", signin);
});