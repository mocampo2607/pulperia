// Referencias al input de contraseña y al ícono del ojo
const pass = document.getElementById("txtPassword");
const icon = document.querySelector(".bxr");

// Evento que se activa cuando el usuario hace clic en el ícono del ojo 
icon.addEventListener('click', function () {

    // Alterna entre mostrar y ocultar la contraseña:
    // - Si está oculta (type="password"), la muestra (type="text")
    // - Si está visible, vuelve a ocultarla
    if (pass.type === 'password') {
        pass.type = 'text';               // Muestra la contraseña
        icon.classList.remove('bx-eye-alt');
        icon.classList.add('bx-eye-slash'); // Cambia el ícono a "ocultar"
    } else {
        pass.type = 'password';           // Oculta la contraseña
        icon.classList.add('bx-eye-alt');
        icon.classList.remove('bx-eye-slash'); // Cambia el ícono a "mostrar"
    }
});

const loginBtn = document.getElementById("btnLogin")

loginBtn.addEventListener("click", Autenticar);


function Autenticar() {


    let usu = document.getElementById('txtUsuario').value;
    let pass = document.getElementById('txtPassword').value;

    $.ajax({
        type: 'POST',
        dataType: 'json',
        url: '/Pulperia/VerificarUsuario',
        data: {
            usuario: usu,
            password: pass
        },
        xhrFields: {
            withCredentials: true      // <<=== NECESARIO
        },
        success: function (respuesta) {

            console.log(respuesta);

            if (respuesta.Estado === 'OK') {
                window.location.replace('/Pulperia/Dashboard');
            }
            else {
                document.getElementById('lblMensaje').innerHTML =
                    'Usuario o contraseña incorrectos.';
            }
        },
        error: function (error) {
            console.error('Error:', error);
        }
    });
}
