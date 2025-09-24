
const regexEmailCurnVirtual = /^[a-z]+[0-9]{1,2}@curnvirtual\.edu\.co$/;

const regexCurnPuntos = /^[aeiou][a-z]*(?:\.[a-z]+)*@curn\.edu\.co$/;
const regexCurnGuionBajo = /^[aeiou][a-z]*(?:_[a-z]+)*@curn\.edu\.co$/;

function verificarEmail() {
    const email = document.getElementById("email").value.trim();
    const resultDiv = document.getElementById("emailResult");

    if (
        regexEmailCurnVirtual.test(email) || 
        regexCurnPuntos.test(email) || 
        regexCurnGuionBajo.test(email)
    ) {
        resultDiv.innerHTML = "✅ <span class='valid'>Correo válido</span>";
    } else {
        resultDiv.innerHTML = "❌ <span class='invalid'>Correo inválido</span>";
    }
}


const regexHex = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/;

function verificarHex() {
    const hex = document.getElementById("hex").value.trim();
    const resultDiv = document.getElementById("hexResult");

    if (regexHex.test(hex)) {
        resultDiv.innerHTML = "✅ <span class='valid'>Hexadecimal válido</span>";
    } else {
        resultDiv.innerHTML = "❌ <span class='invalid'>Hexadecimal inválido</span>";
    }
}

const regexDecimal = /^(?:[0-4],\d{1,2}|5,0{1,2}|0,0{1,2})$/;

function verificarDecimal() {
    const decimal = document.getElementById("decimal").value.trim();
    const resultDiv = document.getElementById("decimalResult");

    if (regexDecimal.test(decimal)) {
        resultDiv.innerHTML = "✅ <span class='valid'>Número decimal válido</span>";
    } else {
        resultDiv.innerHTML = "❌ <span class='invalid'>Número decimal inválido</span>";
    }
}
