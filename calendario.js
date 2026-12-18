
const jornadas = [];

const Trainer = document.getElementById('Trainer');
const Task = document.getElementById('Task');
const Other = document.getElementById('Other');
const Send = document.getElementById('send');

const colores = ['#FF0000', '#0000FF', '#008000', '#FFA500'];

let nombreTurno = Task.value;
let colorTurno = '#FF0000';



document.addEventListener('DOMContentLoaded', function() {

  const calendarEl = document.getElementById('calendar');

  // ==============================
  // FORMATO DE FECHAS
  // ==============================

  function formatoLocal(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    const h = String(date.getHours()).padStart(2, '0');
    const min = String(date.getMinutes()).padStart(2, '0');
    const s = String(date.getSeconds()).padStart(2, '0');

    return `${y}-${m}-${d}T${h}:${min}:${s}`;
  }

  // ==============================
  // CONFIGURACIÓN DEL CALENDARIO
  // ==============================

  const calendar = new FullCalendar.Calendar(calendarEl, {

    initialView: 'timeGridWeek',
    locale: 'en',
    selectable: true,
    selectMirror: true,
    slotDuration: '00:60:00',
    snapDuration: '00:60:00',
    slotLabelInterval: '00:60:00',

    slotMinTime: "07:00:00",
    slotMaxTime: "22:00:00",

    headerToolbar: {
      left: 'prev,next',
      center: 'title',
      right: 'dayGridMonth,timeGridWeek'
    },

    // ==============================
    // SELECCIONAR Y AGREGAR JORNADA
    // ==============================

    select: function(selectionInfo) {

      const inicio = formatoLocal(selectionInfo.start);
      const fin = formatoLocal(selectionInfo.end);
      const asignee = Trainer.value;
      const toDo = Task.value;

      // Guardar jornada
      jornadas.push({ inicio, fin, asignee, toDo });

      // Dibujar jornada
      calendar.addEvent({
        title: `${nombreTurno}\n${Trainer.value}`,
        start: selectionInfo.start,
        end: selectionInfo.end,
        color: colorTurno,
        textColor: 'white'
      });

      // Limpiar selección
      calendar.unselect();

      // Actualizar cálculos
      update();
    },

    // ==============================
    // HACER CLIC PARA ELIMINAR JORNADA
    // ==============================

    eventClick: function(info) {

      const ev = info.event;

      // Buscar la jornada en el array
      const index = jornadas.findIndex(j =>
        j.inicio === formatoLocal(ev.start) &&
        j.fin === formatoLocal(ev.end)
      );

      // Eliminar del array
      if (index !== -1) {
        jornadas.splice(index, 1);
      }

      // Eliminar del calendario
      ev.remove();

      // Actualizar cálculos
      update();
    }

  });

  // ==============================
  // MOSTRAR CALENDARIO
  // ==============================

  calendar.render();

});

//link https://docs.google.com/spreadsheets/d/1ZXoPp0s74dHJS8h2g0zgr0R76_L5X82fCXWEWZuQ-pk/edit?gid=0#gid=0
