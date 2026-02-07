const container = document.querySelector('.container');
const qrCodeBtn = document.querySelector('#qr-btn'); // Ajustado para ID
const qrCodeinput = document.querySelector('#qr-input'); // Ajustado para ID
const qrCodeimg = document.querySelector('#qr-img'); // Ajustado para ID

function generateQrCode() {
    const qrCodeinputValue = qrCodeinput.value;

    if (!qrCodeinputValue) return;

    qrCodeBtn.innerText = 'Gerando QR Code...';

    // API de geração
    qrCodeimg.src = `https://api.qrserver.com/v1/create-qr-code/?size=170x170&data=${qrCodeinputValue}`;

    // Evento para mostrar o QR Code apenas quando a imagem terminar de carregar
    qrCodeimg.addEventListener('load', () => {
        container.classList.add('active');
        qrCodeBtn.innerText = 'Gerar QR Code';
    });
}

qrCodeBtn.addEventListener('click', () => {
    generateQrCode();
});

// Adicional: Gerar ao apertar a tecla "Enter"
qrCodeinput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        generateQrCode();
    }
});