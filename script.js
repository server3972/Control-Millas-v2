// Funciones de utilidad
class ControlMillas {
    constructor() {
        this.registros = this.cargarDelLocalStorage();
        this.inicializarEventos();
        this.actualizarVista();
        this.establecerFechaHoy();
    }

    // Cargar datos del localStorage
    cargarDelLocalStorage() {
        const datos = localStorage.getItem('controlMillas');
        return datos ? JSON.parse(datos) : [];
    }

    // Guardar datos en localStorage
    guardarEnLocalStorage() {
        localStorage.setItem('controlMillas', JSON.stringify(this.registros));
    }

    // Inicializar eventos
    inicializarEventos() {
        const formulario = document.getElementById('milasForm');
        formulario.addEventListener('submit', (e) => this.agregarRegistro(e));

        const btnExportar = document.getElementById('btnExportar');
        btnExportar.addEventListener('click', () => this.exportarCSV());
    }

    // Establecer fecha de hoy en el input
    establecerFechaHoy() {
        const hoy = new Date().toISOString().split('T')[0];
        document.getElementById('fecha').value = hoy;
    }

    // Agregar nuevo registro
    agregarRegistro(evento) {
        evento.preventDefault();

        const fecha = document.getElementById('fecha').value;
        const millas = parseFloat(document.getElementById('millas').value);
        const combustible = parseFloat(document.getElementById('combustible').value);
        const costo = parseFloat(document.getElementById('costo').value) || 0;
        const notas = document.getElementById('notas').value;

        if (!fecha || !millas || !combustible) {
            alert('Por favor completa los campos requeridos');
            return;
        }

        const registro = {
            id: Date.now(),
            fecha,
            millas,
            combustible,
            costo,
            notas
        };

        this.registros.push(registro);
        this.registros.sort((a, b) => new Date(a.fecha) - new Date(b.fecha));
        this.guardarEnLocalStorage();
        this.limpiarFormulario();
        this.actualizarVista();
    }

    // Eliminar registro
    eliminarRegistro(id) {
        if (confirm('¿Estás seguro de que deseas eliminar este registro?')) {
            this.registros = this.registros.filter(r => r.id !== id);
            this.guardarEnLocalStorage();
            this.actualizarVista();
        }
    }

    // Limpiar formulario
    limpiarFormulario() {
        document.getElementById('milasForm').reset();
        this.establecerFechaHoy();
    }

    // Actualizar vista (tabla, estadísticas, etc.)
    actualizarVista() {
        this.actualizarTabla();
        this.actualizarEstadisticas();
    }

    // Actualizar tabla
    actualizarTabla() {
        const cuerpo = document.getElementById('cuerpoTabla');
        const mensajeVacio = document.getElementById('mensajeVacio');

        cuerpo.innerHTML = '';

        if (this.registros.length === 0) {
            mensajeVacio.classList.add('activo');
            return;
        }

        mensajeVacio.classList.remove('activo');

        this.registros.forEach((registro, index) => {
            const fila = document.createElement('tr');

            // Calcular diferencia de millas
            let diferencia = '-';
            let rendimiento = '-';

            if (index > 0) {
                diferencia = (registro.millas - this.registros[index - 1].millas).toFixed(2);
                rendimiento = (diferencia / registro.combustible).toFixed(2);
            }

            fila.innerHTML = `
                <td>${this.formatearFecha(registro.fecha)}</td>
                <td>${registro.millas.toFixed(2)}</td>
                <td>${registro.combustible.toFixed(2)}</td>
                <td>$${registro.costo.toFixed(2)}</td>
                <td>${diferencia}</td>
                <td>${rendimiento}</td>
                <td>${registro.notas || '-'}</td>
                <td>
                    <button class="btn btn-danger" onclick="app.eliminarRegistro(${registro.id})">Eliminar</button>
                </td>
            `;

            cuerpo.appendChild(fila);
        });
    }

    // Actualizar estadísticas
    actualizarEstadisticas() {
        if (this.registros.length === 0) {
            document.getElementById('totalMillas').textContent = '0';
            document.getElementById('totalCombustible').textContent = '0';
            document.getElementById('promedioConsumo').textContent = '0';
            document.getElementById('totalCosto').textContent = '$0.00';
            return;
        }

        // Calcular diferencia de millas
        const milla_inicial = this.registros[0].millas;
        const milla_final = this.registros[this.registros.length - 1].millas;
        const totalMillas = (milla_final - milla_inicial).toFixed(2);

        // Calcular combustible total
        const totalCombustible = this.registros.reduce((sum, r) => sum + r.combustible, 0).toFixed(2);

        // Calcular promedio de consumo
        const promedioConsumo = (totalMillas / totalCombustible).toFixed(2);

        // Calcular costo total
        const totalCosto = this.registros.reduce((sum, r) => sum + r.costo, 0).toFixed(2);

        document.getElementById('totalMillas').textContent = totalMillas;
        document.getElementById('totalCombustible').textContent = totalCombustible;
        document.getElementById('promedioConsumo').textContent = promedioConsumo;
        document.getElementById('totalCosto').textContent = `$${totalCosto}`;
    }

    // Formatear fecha
    formatearFecha(fecha) {
        const opciones = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(fecha).toLocaleDateString('es-ES', opciones);
    }

    // Exportar a CSV
    exportarCSV() {
        if (this.registros.length === 0) {
            alert('No hay registros para exportar');
            return;
        }

        let csv = 'Fecha,Millas/Km,Combustible,Costo,Diferencia,Rendimiento,Notas\n';

        this.registros.forEach((registro, index) => {
            let diferencia = '-';
            let rendimiento = '-';

            if (index > 0) {
                diferencia = (registro.millas - this.registros[index - 1].millas).toFixed(2);
                rendimiento = (diferencia / registro.combustible).toFixed(2);
            }

            csv += `"${registro.fecha}",${registro.millas.toFixed(2)},${registro.combustible.toFixed(2)},$${registro.costo.toFixed(2)},${diferencia},${rendimiento},"${registro.notas}"\n`;
        });

        const elemento = document.createElement('a');
        elemento.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv));
        elemento.setAttribute('download', `control_millas_${new Date().toISOString().split('T')[0]}.csv`);
        elemento.style.display = 'none';
        document.body.appendChild(elemento);
        elemento.click();
        document.body.removeChild(elemento);

        alert('¡Archivo exportado exitosamente!');
    }
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.app = new ControlMillas();
});
