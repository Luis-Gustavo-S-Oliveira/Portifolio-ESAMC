document.getElementById("formContato").addEventListener("submit", function(e) {
    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("email").value.trim();
    let mensagem = document.getElementById("mensagem").value.trim();

    if (nome === "" || email === "" || mensagem === "") {
        e.preventDefault();
        alert("Preencha todos os campos para continuar");


    } else {
        alert("enviado com sucesso");
        document.getElementById("formContato").reset();
    }

});

window.addEventListener("scroll", function() {
    let btn = document.getElementById("btnTopo");
    if (window.scrollY > 300) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
});

document.getElementById("btnTopo").addEventListener("click", function() {
    window.scrollTo({ top: 0, behavior: "smooth" });
});