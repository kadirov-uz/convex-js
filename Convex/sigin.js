const bodyOne = document.querySelector(".body__main");
const bodyTwo = document.querySelector(".body__main2");
const hrefbtn = document.querySelector(".hrefbtn");

const registratsiya = document.querySelector(".sinbtn__two");
const login1 = document.querySelector(".sinbtn__two2");

// login btn 
const loginbtn = document.querySelector(".loginbtn")
const regisbtn = document.querySelector(".loginbtn")
// alert 
const yashilAlert = document.querySelector(".yashil")
const boxAlert = document.querySelector(".box__alert")
// alert 
// alert 
const loginAlert = document.querySelector(".login__alert")
const qizilAlert = document.querySelector(".qizil")
// alert

// toast 
const logint = document.querySelector(".login__toast")

registratsiya.addEventListener("click", registratsiyabtn);
function registratsiyabtn() {

    bodyOne.style.display = "none";

    bodyTwo.style.display = "flex";

    login1.addEventListener("click", loginbtn);
    function loginbtn() {
        bodyOne.style.display = "flex";

        bodyTwo.style.display = "none";
    };
};

let users = [];

function register() {
    const regUsername = document.querySelector('.email').value;
    const regPassword = document.querySelector('.password').value;

    const number1 = document.querySelector(".numberinput").value
    const familyasi = document.querySelector(".familya").value
    const ismi = document.querySelector(".ism").value
    const data = document.querySelector(".data").value



    const newUser = { username: regUsername, password: regPassword, number: number1, familya: familyasi, ism: ismi, data: data };

    if (isUserExist(newUser)) {
        // alert('Bu foydalanuvchi nomi allaqachon ro\'yxatdan o\'tgan!');

        yashilAlert.style.display = "flex"

    } else {
        users.push(newUser);

        localStorage.setItem('users', JSON.stringify(users));

        // alert('Ro\'yxatdan o\'tildi: ' + regUsername);
        boxAlert.style.display = "flex"
    }
}

function isUserExist(newUser) {
    return users.some(user => user.username === newUser.username);
}

function login() {
    const loginUsername = document.querySelector('.sinInput__one').value;
    const loginPassword = document.querySelector('.sinInput__two').value;


    const storedUsersJSON = localStorage.getItem('users');
    if (storedUsersJSON) {
        users = JSON.parse(storedUsersJSON);
    }

    const loginUser = { username: loginUsername, password: loginPassword };

    if (users.some(user => user.username === loginUser.username && user.password === loginUser.password)) {
        // alert('Kirish muvaffaqiyatli');
        const loginbtnA = document.createElement("a")
        loginbtnA.href = "index.html"
        loginAlert.style.display = "flex"


        hrefbtn.appendChild(loginbtnA)
        loginbtnA.appendChild(loginbtn)
    } else {
        // alert('Noto\'g\'ri foydalanuvchi nomi yoki parol');
        qizilAlert.style.display = "flex"
    }
}
// setTimeOut
const myTimeout = setTimeout(myGreeting, 5000);
function myGreeting() {
    loginAlert.style.display = "none"
}
const myTimeouta = setTimeout(myGreetinga, 5000);
function myGreetinga() {
    boxAlert.style.display = "none"
}
const myTimeoutb = setTimeout(myGreetingb, 5000);
function myGreetingb() {
    yashilAlert.style.display = "none"
}
const myTimeoutd = setTimeout(myGreetingd, 5000);
function myGreetingd() {
    qizilAlert.style.display = "none"
}

// aler btn 
const boxBtn = document.querySelector(".boxalert__btn")
const loginBtn = document.querySelector(".login__btn")
const yashilBtn = document.querySelector(".yashiltextbtn")
const qizilBtn = document.querySelector(".qizilalert__btn")

boxBtn.addEventListener("click", btnnaneflex);
function btnnaneflex() {
    boxAlert.style.display = "none"
};
loginBtn.addEventListener("click", btnnaneflexb);
function btnnaneflexb() {
    loginAlert.style.display = "none"
};
yashilBtn.addEventListener("click", btnnaneflexd);
function btnnaneflexd() {
    yashilAlert.style.display = "none"
};
qizilBtn.addEventListener("click", btnnaneflexr);
function btnnaneflexr() {
    qizilAlert.style.display = "none"
};



// const loginUsername = document.querySelector('.sinInput__one').value;
// const loginPassword = document.querySelector('.sinInput__two').value;



// const passwordti = document.querySelector(".password").value
// const emaili = document.querySelector(".email").value
