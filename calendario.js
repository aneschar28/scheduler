
const jornadas = [];

const SofiaCuellar = document.getElementById('SofiaCuellar');
const CarlosSalas = document.getElementById('CarlosSalas');
const MariaArcia = document.getElementById('MariaArcia');
const MilderNavarro = document.getElementById('MilderNavarro');
const Task = document.getElementById('Task');
const Other = document.getElementById('Other');
const Send = document.getElementById('send');
const Time = document.getElementById('time');
const space = Number(Time.value)

const colores = ['#E879A9', '#3B82F6', '#8B5CF6', '#16A085'];

let nombreTurno = Task.value;
let Trainer = "Sofia Cuellar"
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
    slotDuration: `00:${space}:00`,
    snapDuration: `00:${space}:00`,
    slotLabelInterval: `00:${space}:00`,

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

      // Actualizar cálculos
      update();

      const inicio = formatoLocal(selectionInfo.start);
      const fin = formatoLocal(selectionInfo.end);
      const asignee = Trainer;
      const toDo = Task.value;

      // Guardar jornada
      jornadas.push({ inicio, fin, asignee, toDo });

      // Dibujar jornada
      calendar.addEvent({
        title: `${nombreTurno}\n${Trainer}`,
        start: selectionInfo.start,
        end: selectionInfo.end,
        color: colorTurno,
        textColor: 'white'
        
      });

      // Limpiar selección
      calendar.unselect();

      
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
  
  Time.addEventListener('change', function() {

   const space = Number(Time.value);
   const duration = `00:${String(space).padStart(2, '0')}:00`;

   calendar.setOption('slotDuration', duration);
   calendar.setOption('snapDuration', duration);
   calendar.setOption('slotLabelInterval', duration);

  });

  

});

//link https://docs.google.com/spreadsheets/d/1ZXoPp0s74dHJS8h2g0zgr0R76_L5X82fCXWEWZuQ-pk/edit?gid=0#gid=0
