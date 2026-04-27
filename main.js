onload = () =>{
        document.body.classList.remove("container");
        const greetingElement = document.getElementById("greeting");
        const currentTime = new Date().getHours();
        let greeting;

        if (currentTime >= 5 && currentTime < 12) {
                greeting = "Selamat Pagi! ☀️, Semoga Harimu Menyenangkan ya Geulis dan Jangan Lupa Untuk Sarapan";
        } else if (currentTime >= 12 && currentTime < 18) {
                greeting = "Selamat Siang! 🌤️ Jangan lupa makan saing ya nanti kamu sakit lagi";
        } else if (currentTime >= 18 && currentTime < 24) {
                greeting = "Selamat Malam! 🌙, Istirahat yang cukup ya dan jangan begadang walaupun yang bikin suka begadang😄";
        } else {
                greeting = "Selamat Dini Hari! ✨";
        }   

        greetingElement.innerText = greeting;
        // ----------------------------------
};
