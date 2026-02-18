// اسکرول نرم برای دکمه تماس
document.querySelector(".glow-btn").addEventListener("click", function () {
    document.querySelector("#contact").scrollIntoView({
        behavior: "smooth"
    });
});
