    const form = document.querySelector('form');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); 

        const user = document.getElementById('username').value;
        const pass = document.getElementById('password').value;

        if(user && pass) {
            window.location.href = "./index.html"; 
        } else {
            alert("Iltimos, hamma maydonlarni to'ldiring!");
        }
    });