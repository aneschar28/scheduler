
function ResetColor(){

  if (Trainer.value ==="Sofia Cuellar") {colorTurno = colores[0]}
  if (Trainer.value ==="Carlos Salas") {colorTurno = colores[1]}
  if (Trainer.value ==="Maria Jose Arcia") {colorTurno = colores[2]}
  if (Trainer.value ==="Milder Navarro") {colorTurno = colores[3]}

  if (Task.value === "other") { nombreTurno = Other.value }
  else{nombreTurno = Task.value; }

  

}

function update (){

  ResetColor();
  
}

[Trainer,Task, Other]
  .forEach(el => {
      el.addEventListener("input", update);
  });

const API_URL = 'https://script.google.com/macros/s/AKfycbx1xxllbTcSmLZXPyFo5MoUjYAAZehrXu2yNSzjv17q89l_Wrq3cOiVIXZS27P9KM3LjA/exec';

async function enviarJornada(jornada) {

  try {

    const respuesta = await fetch(API_URL, {
      method: 'POST',
      body: JSON.stringify(jornada)
    });

    const resultado = await respuesta.json();

    console.log('Respuesta de Google Sheets:', resultado);

  } catch (error) {

    console.error('Error enviando jornada:', error);

  }

}

Send.addEventListener("click", () => {
  enviarJornada(jornadas);
});







