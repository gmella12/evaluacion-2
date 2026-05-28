class cliente{
    constructor(id,nombre,rut,telefono,licencia){
        this.id=id;
        this.nombre=nombre;
        this.rut=rut;
        this.telefono=telefono;
        this.licencia=licencia;
}
get id(){return this._id;}
get nombre(){return this._nombre;}
get rut(){return this._rut;}
get telefono(){return this._telefono;}
get licencia(){return this._licencia;}

set id(id){this._id=id;}
set nombre(nombre){this._nombre=nombre;}
set rut(rut){this._rut=rut;}
set telefono(telefono){this._telefono=telefono;}
set licencia(licencia){this._licencia=licencia;}

mostrarInfo(){
    return `ID: ${this.id}, Nombre: ${this.nombre}, RUT: ${this.rut}, Teléfono: ${this.telefono}, Licencia: ${this.licencia}`;
}
}

class vehiculo{
    constructor(id,marca,modelo,patente,anio,valordia){
        this.id=id;
        this.marca=marca;
        this.modelo=modelo;
        this.patente=patente;
        this.anio=anio;
        this.valordia=valordia;
}
get id(){return this._id;}
get marca(){return this._marca;}
get modelo(){return this._modelo;}
get patente(){return this._patente;}
get anio(){return this._anio;}
get valordia(){return this._valordia;}

set id(id){this._id=id;}
set marca(marca){this._marca=marca;}
set modelo(modelo){this._modelo=modelo;}
set patente(patente){this._patente=patente;}
set anio(anio){this._anio=anio;}
set valordia(valordia){this._valordia=valordia;}

mostrarInfo(){
    return `ID: ${this.id}, Marca: ${this.marca}, Modelo: ${this.modelo}, Patente: ${this.patente}, Año: ${this.anio}, Valor Día: ${this.valordia}`;
}
}

class contratorenta{
    constructor(id,fechainicio,fechatermino,totaldias,totalpagar,cliente,vehiculo){
        this.id=id;
        this.fechainicio=fechainicio;
        this.fechatermino=fechatermino;
        this.totaldias=totaldias;
        this.totalpagar=totalpagar;
        this.cliente=cliente;
        this.vehiculo=vehiculo;
}
get id(){return this._id;}
get fechainicio(){return this._fechainicio;}
get fechatermino(){return this._fechatermino;}
get totaldias(){return this._totaldias;}
get totalpagar(){return this._totalpagar;}
get cliente(){return this._cliente;}
get vehiculo(){return this._vehiculo;}

set id(id){this._id=id;}
set fechainicio(fechainicio){this._fechainicio=fechainicio;}
set fechatermino(fechatermino){this._fechatermino=fechatermino;}
set totaldias(totaldias){this._totaldias=totaldias;}
set totalpagar(totalpagar){this._totalpagar=totalpagar;}
set cliente(cliente){this._cliente=cliente;}
set vehiculo(vehiculo){this._vehiculo=vehiculo;}

mostrarInfo(){
    return `ID: ${this.id}, Fecha Inicio: ${this.fechainicio}, Fecha Término: ${this.fechatermino}, Total Días: ${this.totaldias}, Total a Pagar: ${this.totalpagar}, Cliente: ${this.cliente.mostrarInfo()}, Vehículo: ${this.vehiculo.mostrarInfo()}`;
}
}

const vehiculosArray = [
    { id: 1, marca: "Toyota", modelo: "Yaris", patente: "AB-CD-11" },
    { id: 2, marca: "Hyundai", modelo: "Accent", patente: "EF-GH-22" },
    { id: 3, marca: "Kia", modelo: "Sportage", patente: "IJ-KL-33" }
];

function renderizarVehiculos() {
    const tbody = document.getElementById('listaVehiculos');
    if (!tbody) return;
    tbody.innerHTML = vehiculosArray.map(vehiculo => `
        <tr>
            <td>${vehiculo.id}</td>
            <td>${vehiculo.marca}</td>
            <td>${vehiculo.modelo}</td>
            <td>${vehiculo.patente}</td>
        </tr>
    `).join('');
}

// Contratos en memoria
const contratosArray = [];

function renderizarContratos(){
    const tbody = document.getElementById('listaContratos');
    if(!tbody) return;
    tbody.innerHTML = contratosArray.map(c => `
        <tr>
            <td>${c.id}</td>
            <td>${c.cliente.nombre}</td>
            <td>${c.vehiculo.marca} ${c.vehiculo.modelo} (${c.vehiculo.patente})</td>
            <td>${c.fechainicio}</td>
            <td>${c.fechatermino}</td>
            <td>${c.totaldias}</td>
            <td>${c.totalpagar}</td>
        </tr>
    `).join('');
}

function poblarSelects(){
    const selectCliente = document.getElementById('cliente');
    const selectVehiculo = document.getElementById('vehiculo');
    if(selectCliente){
        selectCliente.innerHTML = clientesArray.map(c => `<option value="${c.id}">${c.nombre} (RUT: ${c.rut})</option>`).join('');
    }
    if(selectVehiculo){
        selectVehiculo.innerHTML = vehiculosArray.map(v => `<option value="${v.id}">${v.marca} ${v.modelo} (${v.patente}) - $${v.valordia}</option>`).join('');
    }
}

function setupContratoFormListener(){
    const form = document.getElementById('formRegistroContrato');
    if(!form) return;
    form.addEventListener('submit', function(e){
        e.preventDefault();
        const clienteId = parseInt(document.getElementById('cliente').value,10);
        const vehiculoId = parseInt(document.getElementById('vehiculo').value,10);
        const fechaInicio = document.getElementById('fechaInicio').value;
        const fechaFin = document.getElementById('fechaFin').value;
        if(!clienteId || !vehiculoId || !fechaInicio || !fechaFin) return;
        const dInicio = new Date(fechaInicio);
        const dFin = new Date(fechaFin);
        const msPorDia = 1000*60*60*24;
        const diff = Math.round((dFin - dInicio)/msPorDia);
        if(diff < 0){ alert('La fecha fin debe ser igual o posterior a la fecha inicio'); return; }
        const totalDias = diff + 1;
        const clienteObj = clientesArray.find(c => c.id === clienteId);
        const vehiculoData = vehiculosArray.find(v => v.id === vehiculoId);
        if(!clienteObj || !vehiculoData) return;
        const vehiculoObj = new vehiculo(vehiculoData.id, vehiculoData.marca, vehiculoData.modelo, vehiculoData.patente, vehiculoData.anio, vehiculoData.valordia);
        const id = contratosArray.length ? (contratosArray[contratosArray.length-1].id + 1) : 1;
        const totalPagar = totalDias * vehiculoObj.valordia;
        const nuevo = new contratorenta(id, fechaInicio, fechaFin, totalDias, totalPagar, clienteObj, vehiculoObj);
        contratosArray.push(nuevo);
        renderizarContratos();
        form.reset();
    });
}


// Lista de clientes en memoria
const clientesArray = [];

function renderizarClientes() {
    const tbody = document.getElementById('listaClientes');
    if (!tbody) return;
    tbody.innerHTML = clientesArray.map(c => `
        <tr>
            <td>${c.id}</td>
            <td>${c.nombre}</td>
            <td>${c.rut}</td>
            <td>${c.telefono}</td>
            <td>${c.licencia}</td>
        </tr>
    `).join('');
    // actualizar selects de clientes/vehículos
    if(typeof poblarSelects === 'function') poblarSelects();
}

function setupFormListener(){
    const form = document.getElementById('formRegistroClientes');
    if (!form) return;
    form.addEventListener('submit', function(e){
        e.preventDefault();
        const nombre = document.getElementById('nombre').value.trim();
        const rut = document.getElementById('rut').value.trim();
        const telefono = document.getElementById('telefono').value.trim();
        const licencia = document.getElementById('licencia').value.trim();
        if(!nombre || !rut || !telefono || !licencia) return;
        const id = clientesArray.length ? (clientesArray[clientesArray.length-1].id + 1) : 1;
        const nuevo = new cliente(id, nombre, rut, telefono, licencia);
        clientesArray.push(nuevo);
        renderizarClientes();
        form.reset();
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderizarVehiculos();
    renderizarClientes();
    poblarSelects();
    setupFormListener();
    setupContratoFormListener();
    renderizarContratos();
});





