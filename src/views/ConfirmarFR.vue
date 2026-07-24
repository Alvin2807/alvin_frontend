<template>
    <v-app style="background:#D5DBDB;">
        <v-container>
            <v-card class="elevation-0 mt-5">
                <v-toolbar class="elevation-0" id="cabeceraTituloFR">
                    <div>
                        <h3 id="tituloFR">{{titulo.toUpperCase()}} 
                            <span class="red--text"> No: {{editedItem.no_control}}</span>
                        </h3>
                    </div>
                    <v-spacer></v-spacer>
                    <v-btn
                        color="#1A5276"
                        text
                        class="elevation-0 pa-md-3"
                        :loading="loading"
                        :disabled="btnConfirmar"
                        @click="confirmarFR()"
                    >
                     <v-icon>check_circle_outline</v-icon>
                    confirmar
                    </v-btn>
                    <v-btn 
                        color="#1A5276" 
                        text
                        class="elevation-0 pa-md-3"
                        :loading="btnCancelar"
                        @click="cancelarFR()"
                    >
                    <v-icon>close</v-icon>
                    anular
                    </v-btn>
                </v-toolbar>
                <v-divider></v-divider>
                <v-card-text>
                    <v-stepper
                        v-model="formulario"
                        vertical
                        class="elevation-0"
                    >
                        <v-stepper-step
                            :complete="formulario > 1"
                            step="1"
                            color="#1A5276"
                        >
                        <h3 id="datosFR">Datos Generales</h3>
                        </v-stepper-step>
                        <v-stepper-content
                            step="1"
                        >
                            <v-card class="elevation-0">
                                <v-card-text>
                                    <v-form ref="validacion">
                                        <span class="font-weight-bold">Unidad Solicitante
                                            <p>{{editedItem.despacho}}</p>
                                        </span>

                                        <v-row class="mt-3 font-weight-bold">
                                            <span class="mx-3 text-center">Solicitado Por
                                                <p>{{editedItem.solicitado_por}}</p>
                                            </span>

                                            <span class="mx-3 text-center">Entregado Por
                                                <p>{{editedItem.entregado_por}}</p>
                                            </span>

                                            <span class="mx-3 text-center">Aprobado Por
                                                <p>{{editedItem.aprobado_por}}</p>
                                            </span>
                                        </v-row>

                                        <v-row class="mt-3 font-weight-bold">
                                            <span class="mx-2 text-center">Lugar de entrega
                                                <p>{{editedItem.lugar_entrega}}</p>
                                            </span>

                                            <v-col
                                                cols="12"
                                                sm="6"
                                                md="4"
                                            >
                                            <v-autocomplete
                                                v-model="editedItem.recibido_por"
                                                :items="empleados"
                                                item-text="nombre_empleado"
                                                item-value="nombre_empleado"
                                                dense
                                                input="text"
                                                label="Recibido por*"
                                                color="#1A5276"
                                                class="caption my-input"
                                                no-data-text="No hay datos disponibles"
                                                clearable
                                                maxlength="100"
                                                autocomplete="off"
                                                :rules="$rules.required"
                                            >
                                            </v-autocomplete>
                                            </v-col>

                                            <v-col
                                                cols="12"
                                                sm="6"
                                                md="2"
                                            >
                                                <v-menu
                                                    v-model="menuFechaEntrega"
                                                    :close-on-content-click="false"
                                                    :nude-rigth="40"
                                                    offset-y
                                                    min-width="auto"
                                                    transition="fab-transition"
                                                >
                                                <template v-slot:activator="{on, attrs}">
                                                    <v-text-field
                                                        v-model="fecha_entrega"
                                                        label="Fecha de entrega*"
                                                        v-on="on"
                                                        v-bind="attrs"
                                                        color="#1A5276"
                                                        class="caption my-input"
                                                        autocomplete="off"
                                                        dense
                                                        prepend-inner-icon="date_range"
                                                        readonly
                                                        
                                                        :rules="$rules.required"
                                                    >

                                                    </v-text-field>
                                                </template>
                                                <v-date-picker
                                                    v-model="editedItem.fecha_entrega"
                                                    @input="menuFechaEntrega = false"
                                                    color="#1A5276"
                                                    locale="es"
                                                    class="caption"
                                                    :min="editedItem.fecha_crea"
                                                
                                                >
                                                </v-date-picker>
                                                </v-menu>
                                            </v-col>
                                        </v-row>

                                        <v-row>
                                            <v-col
                                                cols="12"
                                                sm="6"
                                                md="12"
                                            >
                                                <v-textarea
                                                    v-model="editedItem.observacion"
                                                    dense
                                                    label="Observación"
                                                    class="caption my-input"
                                                    autocomplete="off"
                                                    color="#1A5276"
                                                    maxlength="100"
                                                    hint="La observación solo puede tener menos de 100 caracteres."
                                                    rows="2"
                                                    :counter="100"
                                                >

                                                </v-textarea>
                                            </v-col>
                                        </v-row>
                                    </v-form>
                                   
                                </v-card-text>
                                <v-btn
                                    color="#1A5276"
                                    class="elevation-0 white--text"
                                    @click="btnSiguiente()"
                                >
                                    siguiente
                                    <v-icon class="mx-1">skip_next</v-icon>
                                </v-btn>
                               
                            </v-card>

                        </v-stepper-content>

                        <v-stepper-step
                            :complete="formulario >2"
                            step="2"
                            color="#1A5276"
                        >
                        <h3 id="datosFR">Detalle del FR</h3>
                        </v-stepper-step>
                        <v-stepper-content step="2">
                            <v-card class="elevation-0">
                                <v-card-text>
                                    <div 
                                        v-for="(articulo, index) in editedItem.articulosFR"
                                        v-bind:key="articulo + index"
                                    >
                                    <v-toolbar class="mt-8 elevation-1" style="border-bottom:1px solid black">
                                        <h3 class="mt-3 red--black">{{articulo.descripcion}}</h3>
                                    </v-toolbar>

                                    <v-row class="mt-3 font-weight-bold">
                                        <span class="mx-3">Código
                                            <p>{{articulo.codigo}}</p>
                                        </span>

                                        <span class="mx-3">Artículo
                                            <p>{{articulo.descripcion}}</p>
                                        </span>

                                        <span class="mx-3">Marca
                                            <p>{{articulo.nombre_marca}}</p>
                                        </span>

                                        <span class="mx-3">Modelo
                                            <p>{{articulo.nombre_modelo}}</p>
                                        </span>

                                        <span class="mx-3">Cantidad Pedida
                                            <p class="text-center">{{articulo.solicitada_fr}}</p>
                                        </span>

                                        <span class="mx-3">Localización
                                            <p>{{articulo.localizacion}}</p>
                                        </span>

                                        <span class="mx-3">Deposito
                                            <p>{{articulo.deposito}}</p>
                                        </span>
                                    </v-row>

                                    <v-row>
                                        <v-tooltip top>
                                            <template v-slot:activator="{on,attrs}">
                                                <v-btn 
                                                    color="#1A5276"
                                                    v-on="on"
                                                    text
                                                    v-bind="attrs"
                                                    class="mt-3 mx-3"
                                                    :disabled="articulo.disabledBtn"
                                                    @click="agregarLocalizacion(index)"
                                                >   
                                                    <v-icon class="mx-1">add</v-icon>
                                                    localización
                                                </v-btn>
                                            </template>
                                            <span>Agregar otra localización</span>
                                        </v-tooltip>
                                    </v-row>

                                        <!--localizaciones-->
                                        <div
                                            v-for="(ubicacion, indexUbicacion) in articulo.ubicaciones"
                                            v-bind:key="ubicacion + indexUbicacion"
                                        >
                                            <v-row class="mt-5">
                                                <v-col 
                                                    cols="12"
                                                    sm="6"
                                                    md="2"
                                                >
                                                <v-autocomplete
                                                    v-model="ubicacion.id_localizacion"
                                                    :items="localizaciones"
                                                    item-text="localizacion"
                                                    item-value="id_localizacion"
                                                    color="#1A5276"
                                                    maxlength="80"
                                                    label="Localización"
                                                    type="text" 
                                                    class="caption my-input" 
                                                    autocomplete="off" 
                                                    no-data-text="No hay datos disponibles"
                                                    :rules="$rules.required"
                                                    dense
                                                    @change="listarDepositos(ubicacion,index, indexUbicacion)"
                                                    @input="validarLocalizacionExiste(index,indexUbicacion)"
                                                >
                                                </v-autocomplete>
                                                </v-col> 
                                                <span class="font-weight-bold">Deposito
                                                    <p>{{ubicacion.deposito}}</p>
                                                </span>

                                                <v-col 
                                                    cols="12"
                                                    sm="6"
                                                    md="1"
                                                >
                                                <v-text-field
                                                    v-model="ubicacion.cantidad_confirmar"
                                                    label="Confirmar"
                                                    dense
                                                    value="codigo"
                                                    color="#1A5276"
                                                    maxlength="100"
                                                    type="number"
                                                    class="caption my-input"
                                                    autocomplete="off"
                                                    :rules="numberRule"
                                                    min="1"
                                                    v-on:click="validar(ubicacion,articulo)"
                                                    @input="verificarCantidad(index,indexUbicacion)"
                                                >
                                                </v-text-field>
                                                </v-col>
                                            </v-row>

                                            <v-alert
                                                v-if="ubicacion.mensajeAlerta"
                                                prominent
                                                type="error"
                                                dense
                                                icon="error"
                                                class="mt-5"
                                            >
                                            El total de la cantidad a confirmar se excede de la cantidad pedida.
                                            </v-alert>

                                            <div v-if="indexUbicacion">
                                                <v-tooltip top>
                                                    <template v-slot:activator="{on, attrs}">
                                                        <v-btn 
                                                            color="red"
                                                            v-on="on"
                                                            text
                                                            v-bind="attrs"
                                                            class="white--text mt-3"
                                                            @click="quitarLocalizacion(index,indexUbicacion)"
                                                        >
                                                            <v-icon class="mx-1" color="white--text">remove</v-icon>
                                                            eliminar
                                                        </v-btn>
                                                    </template>
                                                <span>Quitar de la lista</span>
                                                </v-tooltip>
                                            </div>

                                        </div>
                                    </div>
                                </v-card-text>
                            </v-card>
                            <v-card-actions>
                                <v-btn
                                    color="#1A5276"
                                    class="elevation-1 white--text"
                                    @click="formulario = 1"
                                >
                                <v-icon>skip_previous</v-icon>
                                atras
                                </v-btn>
                            </v-card-actions>

                        </v-stepper-content>

                    </v-stepper>

                </v-card-text>
            </v-card>
            
        </v-container>
    </v-app>
</template>
<script src="sweetalert2.all.min.js"></script>
<script>
import API from '@/api'
import {mapActions} from 'vuex'
import {mapState} from 'vuex'
import 'sweetalert2/dist/sweetalert2.min.css';
export default {
    name: 'SiFrontendConfirmarFR',

    data() {
        return {
            editedTitulo:-1,
            formulario:1,
            btnConfirmar:false,
            menuFechaEntrega:'',
            loading:false,
            btnCancelar:false,
            loader:null,
            localizaciones:[],
            editedItem: { 
                codigo:'',
                descripcion:'',
                nombre_marca:'',
                nombre_modelo:'',
                recibido_por:'',
                observacion:'',
                medida:'',
                orden_compra:'',
                proveedor:'',
                entregado_por:'',
                lugar_entrega:'',
                fecha_entrega:null,
                no_factura:'',
                despacho:'',
                cantidad_almacen:'',
                recibida: '',
                id_fer_detalle:'',
                estado:'',
                id_articulo:'',
                cantidad_stock:'',
                almacen:'',
                deposito:'',
                coddespacho:'',
                id_deposito:'',
                no_control:'',
                articulosFR:
                [
                    {
                     
                    },
                    
                ],
            },

          

            empleados:[],
            nowDate: new Date().toISOString().slice(0,10),
            numberRule: 
            [
                value => !!value || 'Campo obligatorio.',
                v => v > 0 || 'El valor debe ser mayor a cero'
            ],
    };
    },

    mounted() {
        this.mostrarDetallesFR();
    },

    watch: {
      loader () {
        const l = this.loader
        this[l] = !this[l]

        setTimeout(() => (this[l] = false), 600)

        this.loader = null
      },
    },

    computed: {
        ...mapState('FR',['frAriculos']),
        ...mapState(['loginDatos']),
        ...mapState('FR',['detallesFR']),
         titulo () { 
            return this.editedTitulo === -1 ? 'formulario de confirmación de fr' : ''
        },

        fecha_entrega: {
            get() {
                return this.formatoFechaEntregaFR(this.editedItem.fecha_entrega)
            },
            set() {
                this.editedItem.fecha_entrega = null
            }
        
        },
    },

    methods: {
        ...mapActions('FR',['mostrarArticulosFR']),
        mostrarDetallesFR: function () { 
           
            const detallesFr = localStorage.getItem('id_fer_encabe');
            if (!detallesFr) {
                this.$router.push({path:'/solcitudes-de-fr-pendientes'}); 
           }

           this.detallesFR.id_fer_encabe =  detallesFr
           this.cargarDatos = true
           API 
           .get('frPendientes/' + this.detallesFR.id_fer_encabe)
           .then(respuesta => { 
                let { data } = respuesta.data
                console.log(this.editedItem = data);
                this.cargarDatos = false

            for ( let i = 0; i < this.editedItem.articulosFR.length; i++) {
                var almacen_articulos =  this.editedItem.articulosFR[i].almacen_articulos
                var id_ubicacion =  this.editedItem.articulosFR[i].id_ubicacion
                var cantidad_almacen  =  this.editedItem.articulosFR[i].cantidad_almacen
                var cantidad_stock    =  this.editedItem.articulosFR[i].cantidad_stock
                var codigo = this.editedItem.articulosFR[i].codigo
                var id_articulo = this.editedItem.articulosFR[i].id_articulo
                var id_detalle =  this.editedItem.articulosFR[i].id_detalle
                var id_fer_localizacion = this.editedItem.articulosFR[i].id_fer_localizacion
                var id_localizacion = this.editedItem.articulosFR[i].id_localizacion
                var recibida_fr = this.editedItem.articulosFR[i].recibida_fr
                var solicitada_fr = this.editedItem.articulosFR[i].solicitada_fr
                this.editedItem.articulosFR[i].almacen_articulos = parseInt(almacen_articulos)
                this.editedItem.articulosFR[i].cantidad_almacen = parseInt(cantidad_almacen)
                this.editedItem.articulosFR[i].cantidad_stock = parseInt(cantidad_stock)
                this.editedItem.articulosFR[i].codigo = parseInt(codigo)
                this.editedItem.articulosFR[i].id_articulo = parseInt(id_articulo)
                this.editedItem.articulosFR[i].id_detalle = parseInt(id_detalle)
                this.editedItem.articulosFR[i].id_fer_localizacion = parseInt(id_fer_localizacion)
                this.editedItem.articulosFR[i].id_localizacion = parseInt(id_localizacion)
                this.editedItem.articulosFR[i].recibida_fr = parseInt(recibida_fr)
                this.editedItem.articulosFR[i].solicitada_fr = parseInt(solicitada_fr)
                this.editedItem.articulosFR[i].id_ubicacion = parseInt(id_ubicacion)
                this.editedItem.articulosFR[i].disabledBtn = true
                this.editedItem.articulosFR[i].ubicaciones=
                [ 
                    {
                        id_localizacion: (this.editedItem.articulosFR[i].id_localizacion),
                        cantidad_confirmar:(this.editedItem.articulosFR[i].solicitada_fr),
                        id_articulo:(this.editedItem.articulosFR[i].id_articulo),
                        usuario: (this.loginDatos.fk_usuario),
                        id_fer_detalle:(this.editedItem.articulosFR[i].id_detalle),
                        recibida_fr:(this.editedItem.articulosFR[i].solicitada_fr),
                        fk_fer_encabe:(this.editedItem.articulosFR[i].fk_fer_encabe),
                        usuario_modifica:(this.loginDatos.fk_usuario),
                        deposito:(this.editedItem.articulosFR[i].deposito),
                        id_fer_localizacion:( this.editedItem.articulosFR[i].id_fer_localizacion),
                        mensajeAlerta:false,
                        
                    }
 
                ]
             
            }

            if (this.editedItem.despacho !== null) {
              API 
              .get('mostrar_localizaciones_confirmacion_orden_compra/' + this.editedItem.fk_solicitado)
              .then(respuesta=>{
                  this.localizaciones = respuesta.data.data;
              })

               API 
                .get('traerEmpleados/' + this.editedItem.fk_solicitado)
                .then(respuesta=>{
                    this.empleados = respuesta.data.data;
                });
             
                } else { 
                    this.localizaciones.id_localizacion = null
                }
           })

        },

        formatoFechaEntregaFR (fechAproxEntr) {
            if (!fechAproxEntr) return null

            const [year, month, day] = fechAproxEntr.split('-')
            return `${day}/${month}/${year}`
        },

        btnSiguiente:function(){
            if (this.$refs.validacion.validate()) {
                this.formulario = 2
            }
        },

        agregarLocalizacion: function(index){ 
        
            this.editedItem.articulosFR[index].ubicaciones.push({
                 id_localizacion:'',
                 deposito:'',
                 id_articulo: this.editedItem.articulosFR[index].id_articulo,
                 cantidad_confirmar: '',
                 id_fer_detalle: this.editedItem.articulosFR[index].id_fer_detalle,
            });

            this.$set(
                this.editedItem.articulosFR,
                index,
                this.editedItem.articulosFR[index]
            );
                
        },

        validar: function (ubicacion,articulo) { 
            if (parseInt(ubicacion.cantidad_confirmar) > parseInt(articulo.solicitada_fr)) {
                ubicacion.mensajeAlerta = true 
               
            } else if (parseInt(ubicacion.cantidad_confirmar) < parseInt(articulo.solicitada_fr)) {
                ubicacion.mensajeAlerta = false
                
            } else if (parseInt(ubicacion.cantidad_confirmar) == parseInt(articulo.solicitada_fr)) {
                ubicacion.mensajeAlerta = false
               
            }
            
        },

        verificarCantidad: function (index,indexUbicacion) { 
          var cantidad =  this.editedItem.articulosFR[index].ubicaciones[indexUbicacion].cantidad_confirmar
          this.editedItem.articulosFR[index].ubicaciones[indexUbicacion].cantidad_confirmar = parseInt(cantidad)
          const datos = {
               cantidad_confirmar: cantidad,
                localizacion: this.editedItem.articulosFR[index].ubicaciones
            }

             let sum = 0
            datos.localizacion.forEach(item=>
            { 
                sum += parseInt(item.cantidad_confirmar)
               
            });

             this.valorTotalConfirmar = sum
                console.log(this.valorTotalConfirmar);
         
            if (sum > this.editedItem.articulosFR[index].solicitada_fr) {
                
                this.editedItem.articulosFR[index].disabledBtn = true
                this.btnConfirmar = true
                this.editedItem.articulosFR[index].ubicaciones[indexUbicacion].mensajeAlerta = true
                this.$set(
                    this.editedItem.articulosFR,
                    index,
                    this.editedItem.articulosFR[index]
                );
            } else if (sum < this.editedItem.articulosFR[index].solicitada_fr) {
                 this.editedItem.articulosFR[index].disabledBtn = false
              
                this.btnConfirmar = true
                this.editedItem.articulosFR[index].ubicaciones[indexUbicacion].mensajeAlerta = false
                this.$set(
                    this.editedItem.articulosFR,
                    index,
                    this.editedItem.articulosFR[index]
                );
            } else if (sum == this.editedItem.articulosFR[index].solicitada_fr) {
                this.editedItem.articulosFR[index].disabledBtn = true
                this.btnConfirmar = false
                this.editedItem.articulosFR[index].ubicaciones[indexUbicacion].mensajeAlerta = false
                this.$set(
                    this.editedItem.articulosFR,
                    index,
                    this.editedItem.articulosFR[index]
                );

            }
        },

         listarDepositos:function(ubicacion,index, indexUbicacion){

            if (ubicacion.id_localizacion !== null) {
                API
                .get('listar_localizaciones_confirmacion_fr/' + ubicacion.id_localizacion)
                .then(respuesta=>{
                this.editedItem.articulosFR[index].ubicaciones[indexUbicacion].deposito = respuesta.data.data.descripcion;
                this.editedItem.articulosFR[index].id_localizacion = ubicacion.id_localizacion
                this.editedItem.articulosFR[index].deposito = ubicacion.deposito
                this.editedItem.articulosFR[index].localizacion = respuesta.data.data.localizacion
                this.$set(
                    this.editedItem.articulosFR,
                    index,
                    this.editedItem.articulosFR[index]
                );

                })
            }
           

        },

        validarLocalizacionExiste:function(index,indexUbicacion){ 
          let cant = this.editedItem.articulosFR[index].ubicaciones.filter(data =>data.id_localizacion === this.editedItem.articulosFR[index].ubicaciones[indexUbicacion].id_localizacion)
          if (cant.length > 1) {
              Swal.fire({
                title: 'Ya existe en la lista esta localizacion',
                icon: 'error',
                showCancelButton: false,
                confirmButtonColor: '#3085d6',
                confirmButtonText: 'OK',
                confirmButtonColor:'#B71C1C'
                }).then((result) => {
                if (result.isConfirmed) {
                    this.editedItem.articulosFR[index].ubicaciones[indexUbicacion].id_localizacion = null
                    this.editedItem.articulosFR[index].ubicaciones[indexUbicacion].deposito = null
                    this.$set(
                    this.editedItem.articulosFR,
                    index,
                    this.editedItem.articulosFR[index]
                    );
                } else if (result.dismiss) {
                    this.editedItem.articulosFR[index].ubicaciones[indexUbicacion].id_localizacion = null
                    this.editedItem.articulosFR[index].ubicaciones[indexUbicacion].deposito = null
                    this.$set(
                    this.editedItem.articulosFR,
                    index,
                    this.editedItem.articulosFR[index]
                    );
                }
                })
          } 
        },

        quitarLocalizacion: function(index,indexUbicacion){
            if (this.editedItem.articulosFR[index].ubicaciones.length > 1) {
               this.disabledBtn = false
               this.editedItem.articulosFR[index].ubicaciones.splice(indexUbicacion, 1)
                this.$set(
                    this.editedItem.articulosFR,
                    index,
                    this.editedItem.articulosFR[index]
                );
            } 
        },

        confirmarFR: function () { 
            if (this.$refs.validacion.validate()) {
                this.editedItem.usuario_modifica = this.loginDatos.fk_usuario
                this.loader = 'loading'
                Swal.fire({
                    title: '¿Estas seguro de confirmar?',
                    text: "Se confirmará en la localizaciones correspondientes",
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#3085d6',
                    cancelButtonColor: '#d33',
                    confirmButtonText: 'Sí',
                    cancelButtonText:'No'
                    }).then((result) => {
                    if (result.isConfirmed) {
                        API 
                        .put('confirmar_todo_fr', this.editedItem)
                        .then(respuesta => { 
                            if (respuesta.data.ok) {
                                this.mostrarArticulosFR()
                                this.$emit('mostrarFR');
                                this.mensajeConfirmarTodo(respuesta.data.confirmado)
                                this.$router.push({path:'/solcitudes-de-fr-pendientes'}); 
                                
                            } else if (respuesta.data.ok == false) {
                                this.mensajeErrorConfirmar(respuesta.data.mensajeError)
                            }
                        })
                        }
                    })
            }
            
        },

        mensajeConfirmarTodo: function (confirmado) { 
            Swal.fire({ 
                icon: 'success',
                title:'Genial',
                text: confirmado,
                showConfirmButton: false,
                timer:2000
            })
        },

        mensajeErrorConfirmar(mensajeError){
            Swal.fire({
                icon: 'error',
                title: mensajeError,
                showConfirmButton:false,
                timer:1500
            })
        },

        cancelarFR:function(){
            this.loader = 'btnCancelar'
            this.editedItem.usuario_modifica = this.loginDatos.fk_usuario
            for (let i = 0; i < this.editedItem.articulosFR.length; i++) {
               this.editedItem.articulosFR[i].usuario_modifica = this.loginDatos.fk_usuario
            }
            API
            .get('verificar_existe_cantidad_recibida_fr/' + this.detallesFR.id_fer_encabe)
            .then(respuesta=>{ 
                this.cantidadRecibidaArticulos = respuesta.data.data;
                if (this.cantidadRecibidaArticulos >=1) {
                  Swal.fire({
                    icon: 'error',
                    title: 'No se puede anular este FR',
                    confirmButtonColor:'#B71C1C'
                    })
                } else {
                    Swal.fire({
                        title: '¿Estas seguro de anular este FR?',
                        icon: 'warning',
                        showCancelButton: true,
                        confirmButtonColor: '#3085d6',
                        cancelButtonColor: '#d33',
                        confirmButtonText: 'Sí',
                        cancelButtonText:'No'
                    }).then((result) => {
                    if (result.isConfirmed) {
                       API
                       .put('cancelar_fr', this.editedItem)
                       .then(respuesta=>{
                           if (respuesta.data.ok) {
                            this.mostrarArticulosFR()
                            this.$emit('mostrarFR');
                            this.mensajeCancelarFrCompletoExistoso(respuesta.data.mensajeAprobado)
                            this.$router.push({path:'/solcitudes-de-fr-pendientes'}); 
                             
                           }
                       })
                    }
                    })
                }
            })
        },

        mensajeCancelarFrCompletoExistoso: function (mensajeAprobado) { 
            Swal.fire({ 
                icon: 'success',
                title:'Genial',
                text: mensajeAprobado,
                showConfirmButton: false,
                timer:2000
            })
        },
    },
};
</script>
<style>
#cabeceraTituloFR{
     padding: 13px;
     border-left: 15px solid#1F618D;
     
}

.my-input input{
  text-transform: uppercase;
}

#tituloFR{
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif;
    font-size: 15px;   
}

#datosFR{
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif;  
    font-size:15px;
}
</style>