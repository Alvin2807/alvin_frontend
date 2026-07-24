<template>
   <v-app style="background:#D5DBDB;">
       <v-container>
           <v-card class="elevation-0 mt-5">
               <v-toolbar class="elevation-0" id="cabeceraTituloFR">
                    <div class="text-center">
                        <h3 id="tituloFR">{{tituloFormulario.toUpperCase()}} <span class="red--text"> No de control: {{editedItem.no_control}}</span></h3>
                    </div>
                     <v-spacer></v-spacer>
                        <v-btn 
                            class="elevation-0 pa-md-3" 
                            color="#1A5276" 
                            text
                            :disabled="btnGenerarPDF"
                            :loading="btnGenerarPDF"
                            @click="imprimir()"
                        >
                        imprimir
                        <v-icon>print</v-icon>
                        </v-btn>
               </v-toolbar>
               <v-divider></v-divider>
               
               <v-card-text>
                  
                <v-alert
                    dense
                    type="error"
                    v-if="mensaje"
                    class="mt-5"
                >
                   No se puede crear un FR, porque no  <strong>existe</strong> ningun artículo confirmado en <strong>almacen.</strong>
                </v-alert>
                <v-alert
                    dense
                    type="error"
                    v-if="mensajeLocalizacion"
                >
                   No se puede crear un FR, porque no  <strong>existe</strong> ninguna <strong>localización predeterminada</strong>
                </v-alert>
                <v-stepper
                    v-model="e6"
                    vertical
                    class="elevation-0"
                    v-if="verificarOrdenFr"
                >
                    <v-stepper-step
                        :complete="e6 > 1"
                        step="1"
                        color="#1A5276"
                    >
                     <h3 id="datosFr">Datos generales</h3>
                    </v-stepper-step>

                    <v-stepper-content step="1">
                        <v-card class="elevation-0">
                            <v-card-text>
                                <span id="campoRequeridoFr">Campos requeridos*</span>
                                <v-form ref="validacion" class="mt-1">
                            
                                    <v-row class="mt-3">
                                        <v-col
                                            cols="12"
                                            sm="6"
                                            md="12"
                                            >
                                            <v-autocomplete
                                                v-model="editedItem.fk_despacho"
                                                :items="unidadSolicitante"
                                                item-text="despacho"
                                                item-value="codigo"
                                                color="#1A5276"
                                                label="Unidad solicitante*"
                                                class="caption my-input"
                                                no-data-text="No hay datos disponibles"
                                                clearable
                                                dense
                                                maxlength="100"
                                                autocomplete="off"
                                                :rules="$rules.required"
                                                @change="traerLocalizacion()"
                                                
                                            >
                                            </v-autocomplete>
                                        </v-col>

                                        <v-col
                                            cols="12"
                                            sm="6"
                                            md="4"
                                            >
                                            <v-text-field
                                                v-model="editedItem.localizacion"
                                                color="#1A5276"
                                                label="Localización Predeterminada*"
                                                class="caption my-input"
                                                readonly
                                                dense
                                                maxlength="100"
                                                autocomplete="off"
                                                :rules="$rules.required"
                                            >
                                            </v-text-field>
                                        </v-col>

                                        <v-col
                                            cols="12"
                                            sm="6"
                                            md="4"
                                            >
                                                <v-text-field
                                                    v-model="editedItem.deposito"
                                                    color="#1A5276"
                                                    label="Deposito"
                                                    class="caption my-input"
                                                    readonly
                                                    dense
                                                    maxlength="100"
                                                    autocomplete="off"
                                                    :rules="$rules.required"
                                                
                                                >
                                                </v-text-field>
                                        </v-col>

                                        <v-col
                                            cols="12"
                                            sm="6"
                                            md="4"
                                        >
                                        <v-text-field
                                            v-model="editedItem.entregado_por"
                                            dense
                                            label="Entregado por"
                                            color="#1A5276"
                                            class="caption my-input"
                                            maxlength="100"
                                            autocomplete="off"
                                            readonly
                                        >
                                                </v-text-field>
                                        </v-col>


                                        <v-col
                                            cols="12"
                                            sm="6"
                                            md="4"
                                            >
                                            <v-text-field
                                                v-model="editedItem.lugar_entrega"
                                                dense
                                                label="Lugar de entrega"
                                                color="#1A5276"
                                                class="caption my-input"
                                                maxlength="100"
                                                autocomplete="off"
                                                readonly
                                            >
                                            </v-text-field>
                                        </v-col>

                                        <v-col
                                            cols="12"
                                            sm="6"
                                            md="3"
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
                                                >

                                                </v-text-field>
                                            </template>
                                            <v-date-picker
                                                v-model="editedItem.fecha_entrega"
                                                @input="menuFechaEntrega = false"
                                                color="#1A5276" 
                                                locale="es"
                                                class="caption"
                                                :max="nowDate"
                                            >
                                            </v-date-picker>
                                            </v-menu>
                                        </v-col>

                                        <v-col
                                            cols="12"
                                            sm="6"
                                            md="5"
                                        >
                                            <v-autocomplete
                                                v-model="editedItem.solicitado_por"
                                                :items="empleados"
                                                item-text="nombre_empleado"
                                                item-value="1"
                                                dense
                                                label="Solicitado por*"
                                                color="#1A5276"
                                                class="caption my-input"
                                                clearable
                                                maxlength="100"
                                                no-data-text="No hay datos disponibles"
                                                autocomplete="off"
                                                :rules="$rules.required"
                                            >
                                            </v-autocomplete>
                                        </v-col>

                                        <v-col
                                            cols="12"
                                            sm="6"
                                            md="5"
                                        >
                                            <v-autocomplete
                                                v-model="editedItem.aprobado_por"
                                                :items="empleados_aprobado_por"
                                                item-text="nombre_empleado"
                                                item-value="nombre_empleado"
                                                dense
                                                label="Aprobado por*"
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
                                            md="5"
                                        >
                                            <v-autocomplete
                                                v-model="editedItem.recibido_por"
                                                :items="empleados"
                                                item-text="nombre_empleado"
                                                item-value="nombre_empleado"
                                                dense
                                                label="Recibido por*"
                                                color="#1A5276"
                                                class="caption my-input"
                                                no-data-text="No hay datos disponibles"
                                                clearable
                                                maxlength="100"
                                                autocomplete="off"
                                            >
                                            </v-autocomplete>
                                        </v-col>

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
                                                clearable
                                                autocomplete="off"
                                                color="#1A5276"
                                                maxlength="100"
                                                hint="La observación solo puede tener menos de 100 caracteres."
                                                rows="2"
                                                :counter="100"
                                                no-resize
                                            >

                                            </v-textarea>
                                        </v-col>
                                    </v-row>
                                </v-form>
                            </v-card-text>
                        </v-card>
                        <v-btn
                            color="#1A5276"
                            class="mt-5 white--text"
                            @click="siguiente()"
                        >
                            siguiente
                            <v-icon class="mx-1">skip_next</v-icon>
                        </v-btn>
                        <v-btn 
                            color="#2980B9"
                            class="mx-3 mt-5 elevation-0 white--text"
                            :loading="btnGuardarDatosGenerales"
                            :disabled="btnGuardarDatosGenerales"
                            @click="guardarDatosGenerales()"
                        >
                           guardar datos generales
                        </v-btn>
                   
                    </v-stepper-content>

                    <v-stepper-step
                    :complete="e6 > 2"
                    step="2"
                    color="#1A5276"
                    >
                    <h3 id="datosFr">Detalles de artículos</h3>
                    </v-stepper-step>

                    <v-stepper-content step="2">
                        <v-form ref="validarDetalles">
                            <div 
                                v-for="(articulo, index) in editedItem.articulosFR"
                                v-bind:key="articulo + index"
                            >
                            <v-toolbar class="mt-2 elevation-1" style="border-bottom:1px solid black">
                                <h3 class="mt-3 red--black">{{articulo.articulo}}</h3>
                            </v-toolbar>
                                <v-row class="mt-5 mx-3">
                                    <span class="font-weight-medium">Código
                                        <p>{{articulo.codigo}}</p>
                                    </span>
                                    <span class="mx-3 font-weight-medium">Artículo
                                        <p>{{articulo.articulo}}</p>
                                    </span>
                                     <span class="mx-3 font-weight-medium">Marca
                                        <p>{{articulo.nombre_marca}}</p>
                                    </span>
                                     <span class="mx-3 font-weight-medium">Modelo
                                        <p>{{articulo.nombre_modelo}}</p>
                                    </span>

                                    <span class="mx-3 font-weight-medium">Orden de Compra
                                        <p>{{articulo.orden_compra}}</p>
                                    </span>

                                    <span class="mx-3 font-weight-medium">Cantidad en almacén
                                        <p class="text-center">{{articulo.cantidad_almacen}}</p>
                                    </span>

                                   <!--  <v-col
                                        cols="12"
                                        sm="6"
                                        md="3"
                                        >
                                        <v-text-field
                                            v-model="articulo.articulo"
                                            :disabled="articulo.fk_fer_encabe == editedItem.id_fer_encabe"
                                            label="Seleccionar artículo"
                                            color="blue darken-4"
                                            class="caption my-input"
                                            autocomplete="off"
                                            maxlength="100"
                                            readonly
                                            outlined
                                            dense
                                            @click="buscarArticulo(articulo)"
                                            :rules="$rules.required"
                                            :value="articulo.id_articulo"
                                            prepend-inner-icon="search"
                                        >
                                        </v-text-field>
                                        <v-overlay :value="overlay" :opacity="opacity">
                                            <v-progress-circular
                                            indeterminate
                                            size="170"
                                            color="#1E3FC6"
                                            dark
                                            ><h3>Por favor espere...</h3></v-progress-circular>
                                        </v-overlay>
                                    </v-col> -->

                                  <!--   <v-col
                                        cols="12"
                                        sm="6"
                                        md="2"
                                        >
                                        <v-text-field
                                            v-model="articulo.nombre_marca"
                                            :disabled="articulo.fk_fer_encabe == editedItem.id_fer_encabe"
                                            label="Marca"
                                            color="blue darken-4"
                                            class="caption my-input"
                                            autocomplete="off"
                                            maxlength="100"
                                            readonly
                                            outlined
                                            dense
                                            :value="articulo.id_detalle"
                                        >
                                        </v-text-field>
                                    </v-col> -->

                                  <!--   <v-col
                                        cols="12"
                                        sm="6"
                                        md="3"
                                        >
                                        <v-text-field
                                            v-model="articulo.nombre_modelo"
                                            :disabled="articulo.fk_fer_encabe == editedItem.id_fer_encabe"
                                            label="Modelo"
                                            color="blue darken-4"
                                            class="caption my-input"
                                            autocomplete="off"
                                            maxlength="100"
                                            readonly
                                            outlined
                                            dense
                                            :value="articulo.id_solicitud"
                                        >
                                        </v-text-field>
                                    </v-col> -->

                                      <v-col
                                        cols="12"
                                        sm="6"
                                        md="1"
                                        >
                                        <v-text-field
                                            v-model="articulo.cantidad_pedida"
                                            label="Cant. a solicitar"
                                            color="#1A5276"
                                            class="caption my-input"
                                            autocomplete="off"
                                            maxlength="100"
                                            type="number"
                                            dense
                                            min="1"
                                            :rules="numberRule"
                                            @input="verificarCantidad(index)"
                                        >
                                        </v-text-field>
                                    </v-col>

                                  <!--   <v-col
                                        cols="12"
                                        sm="6"
                                        md="2"
                                        >
                                        <v-text-field
                                            v-model="articulo.cantidad_almacen"
                                            :disabled="articulo.fk_fer_encabe == editedItem.id_fer_encabe"
                                            label="Cantidad en almacén"
                                            color="blue darken-4"
                                            class="caption my-input"
                                            autocomplete="off"
                                            maxlength="100"
                                            type="number"
                                            readonly
                                            dense
                                            outlined
                                        >
                                        </v-text-field>
                                    </v-col> -->
                                </v-row>
                                <v-row class="mt-3">
                                    <v-alert
                                        v-if="articulo.alert"
                                        dense
                                        type="error"
                                        class="mx-5"
                                    >
                                    La cantidad a solicitar se excede de la cantidad en almacén
                                    </v-alert>
                                </v-row>
                                <div>
                                    <v-tooltip top>
                                        <template v-slot:activator="{on, attrs}">
                                            <v-btn 
                                                color="red"
                                                text
                                                v-on="on"
                                                v-bind="attrs"
                                                class="mt-5"
                                                @click="eliminar(index,articulo)"
                                            >
                                                <v-icon class="mx-1" color="red">delete_forever</v-icon>
                                                Eliminar
                                            </v-btn>
                                        </template>
                                        <span>Eliminar de la lista</span>
                                    </v-tooltip>
                                </div>
                            </div>
                         
                        </v-form>
                        <v-divider class="mt-5"></v-divider>

                        <v-toolbar class="elevation-0" height="100px">
                            <div class="text-center">
                                <h3 class="text-md-body-1 font-weight-medium">Artículos en almacén</h3>
                            </div>
                        <v-spacer></v-spacer>
                            <v-col
                                cols="3"
                                sm="3"
                            >
                            <v-text-field
                                v-model="search"
                                label="Buscar"
                                single-line
                                dense
                                hide-details
                                class="caption my-input"
                                color="#1A5276"  
                                append-icon="mdi-magnify"
                                clearable
                            >
                            </v-text-field>
                            </v-col>
                        </v-toolbar>

                        <v-data-table 
                            no-data-text="No hay artículos para mostrar"
                            :footer-props="{itemsPerPageText: 'Artículos por páginas'}"
                            no-results-text="No se econtro ningún resultado"
                            :items-per-page="5"
                            class="elevation-0 mt-5"
                            :headers="headers"
                            :items="desserts"
                            :search="search"
                            :loading="datos"
                            loading-text="Cargando por favor espere..."
                        >
                            <template v-slot:[`item.actions`]="{item}">
                            <v-tooltip top>
                                <template v-slot:activator="{on, attrs}">
                                    <v-btn
                                        v-on="on"
                                        text
                                        color="#1A5276" 
                                        class="elevation--0"
                                        v-bind="attrs"
                                        @click="elegirArticulo(item)"
                                    >
                                    <v-icon>add</v-icon>
                                    </v-btn>
                                </template>
                                <span>Agregar artículo</span>
                            </v-tooltip>
                            </template>
                        </v-data-table>
                    <v-btn
                        color="#1A5276"
                        class="mt-5 white--text"
                        @click="e6 = 1"
                    >
                    atras
                    <v-icon class="mx-1">skip_previous</v-icon>
                    </v-btn>

                    <v-btn
                        color="#2980B9"
                        class="mt-5 mx-2 white--text"
                        :disabled="btnGuardar"
                        :loading="btnGuardarDetalles"
                        @click="guardarDetallesArticulo()"
                    >
                       guardar detalles
                    </v-btn>
                    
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
import {mapState} from 'vuex'
import 'sweetalert2/dist/sweetalert2.min.css';
import mpImg from '@/assets/logoMP.js';
import logoSPA from '@/assets/logoSPA.js';
import autoTable from 'jspdf-autotable';
import { jsPDF } from 'jspdf'
export default {
    data() {
        return {
             e6: 1,
             titulo:-1,
             btnGenerarPDF:false,
             btnGuardar:false,
             btnGuardarDatosGenerales:false,
             loader: null,
             btnGuardarDetalles:false,
             count:'',
             contador:[],
             datos:'',
             mensajeSalir:true,
             btnArticulo:true,
             search:'',
             isDisabled: true,
             verificarOrdenFr:true,
             mensajeLocalizacion:false,
             mensajeFR:false,
             mensaje:false,
             menuFechaEntrega:'',
             isDisabledRegistrar: false,
             empleadosSolitante:{},
             unidadSolicitante:[],
             empleadosSolitadorPor:{},
             empleados:[],
             empleados_aprobado_por:[],
             listadoOrden:[],
             articulos:[],
             ordenesFR:[],
             totalPrederteminadas:[],
             localizaciones:{},
             desserts:[],
             articulosExiste:[],
             disponible_almacen:[],
             contadorFR:{},
             headers: 
            [
                {
                text: 'Código',
                align: 'start',
                sortable: false,
                value: 'codigo',
                },
                { text: 'Descripción', value: 'descripcion'},
                { text: 'Marca', value: 'marca'},
                { text: 'Modelo', value: 'modelo'},
                { text: 'Cant. Almacen', value: 'cantidad_almacen'},
                { text: 'N° orden', value: 'orden_compra'},
                { text: 'Seleccionar', value: 'actions', sortable: false},
            ],
            
             editedItem: 
                {
                    no_control:'',
                    fk_despacho:'',
                    entregado_por:'',
                    lugar_entrega:'',
                    fecha_entrega:null,
                    solicitado_por:'',
                    aprobado_por:'',
                    recibido_por:'',
                    observacion:'',
                    fk_localizacion:'',
                    id_fer_localizacion:'',
                    usuario_modifica:'',
                    articulosFR:
                    [
                        {
                            id_solicitud:'',
                            id_detalle:'',
                            articulo:'',
                            id_articulo:'',
                            nombre_marca:'',
                            nombre_modelo:'',
                            cantidad_pedida: '',
                            cantidad_almacen:'',
                            alert:false,

                        }
                    ],
                     
                },
                nowDate: new Date().toISOString().slice(0,10),
            datosPDF: { 
                republica:'REPÚBLICA DE PANAMÁ',
                ministerio:'MINISTERIO PÚBLICO',
                direccion: 'DIRECCIÓN DE INFORMÁTICA',
                formulario:'FORMULARIO DE ENTREGA Y RECEPCIÓN DE ACTIVOS INFORMÁTICOS',
                departamento_entregante:'DEPARTAMENTO ENTREGANTE:',
                fecha_entrega:'FECHA DE ENTREGA:',
                lugar_entrega:'LUGAR DE ENTREGA:',
                descripcion_activos:'DESCRIPCIÓN DE LOS ACTIVOS A ENTREGAR',
                quien_recibe:'Quien Recibe',
                quien_entrega:'Quien Entrega (Almacen)',
                unidad_solicitante:'UNIDAD SOLICITANTE:',
                vb_encargado_responsable:'VB. Encargado Responsable (Almacen)',
                vb_encargado_responsable_2:'VB. Encargado Responsable',
                no_control:'N° control:'
            },
            numberRule: 
                [
                    value => !!value || 'Campo obligatorio.',
                    v => v > 0 || 'El valor debe ser mayor a cero'
                ],
        }
    },

    mounted() {
        this.mostrarUnidadesSolicitante();
        this.mostrarEmpleadosAprobadoPor()
        this.contarOrdenFr();
        this.mostrarInformacion();
        this.mostrarVistaArticulos();
    },

      watch: {
      loader () {
        const l = this.loader
        this[l] = !this[l]

        setTimeout(() => (this[l] = false), 3000)

        this.loader = null
      },
    },

    computed: {
        ...mapState(['loginDatos']),
        ...mapState('FR',['detallesFR']),
        tituloFormulario () { 
            return this.titulo === -1 ? 'formulario de editar fr' : ''
        },

        fecha_entrega: { 
            get () { 
                return this.formatoFechaEntregaFR(this.editedItem.fecha_entrega)   
            },

            set () {
                this.editedItem.fecha_entrega = null
            }
        },

    },

    methods: {

        mostrarInformacion: function () { 
            const solicitudesFr = localStorage.getItem('id_fer_encabe')

            if ( !solicitudesFr) {
               this.$router.push({path:'/solcitudes-de-fr-pendientes'});  
            }

            this.detallesFR.id_fer_encabe = solicitudesFr
            API 
            .get('detalles_fr_pendientes/' + this.detallesFR.id_fer_encabe)
            .then(respuesta=>{ 
                let { data } = respuesta.data
                console.log(this.editedItem = data);
                var id_localizacion = this.editedItem.id_localizacion
                this.editedItem.id_localizacion = parseInt(id_localizacion)

                if (this.editedItem.recibido_por == null) {
                    this.editedItem.recibido_por = ''
                }

                for (let i = 0; i < this.editedItem.articulosFR.length; i++) {
                   var id_articulo = this.editedItem.articulosFR[i].id_articulo
                   var codigo = this.editedItem.articulosFR[i].codigo
                   var id_fer_localizacion = this.editedItem.articulosFR[i].id_fer_localizacion
                   var cantidad_almacen = this.editedItem.articulosFR[i].cantidad_almacen
                   var id_detalle = this.editedItem.articulosFR[i].id_detalle
                   this.editedItem.articulosFR[i].id_articulo = parseInt(id_articulo)
                   this.editedItem.articulosFR[i].id_detalle = parseInt(id_detalle)
                   this.editedItem.articulosFR[i].cantidad_almacen = parseInt(cantidad_almacen)
                   this.editedItem.articulosFR[i].codigo = parseInt(codigo)
                   this.editedItem.articulosFR[i].id_fer_localizacion = parseInt(id_fer_localizacion)
                }

                 API 
                    .get('traerEmpleados/' + this.editedItem.fk_despacho)
                    .then(respuesta1=>this.empleados = respuesta1.data.data)
                }
                
            );

        },


        mostrarUnidadesSolicitante: function () {
            API 
            .get('depositos')
            .then(respuesta=>this.unidadSolicitante = respuesta.data.data)
        },


        formatoFechaEntregaFR (fechaFR) {
           if (!fechaFR) return null
           const [year, month, day] = fechaFR.split('-')
           return `${day}/${month}/${year}`
        },


        mostrarEmpleadosAprobadoPor: function () { 
            const nombreEmpleadosAprobado = localStorage.getItem('codigo_despacho',this.loginDatos.codigo_despacho);
            if (! this.loginDatos.codigo_despacho && ! nombreEmpleadosAprobado) {
                return
            }
            this.loginDatos.codigo_despacho =   this.loginDatos.codigo_despacho || nombreEmpleadosAprobado
            API 
            .get('traerEmpleados/' +  this.loginDatos.codigo_despacho)
            .then(respuesta=>this.empleados_aprobado_por = respuesta.data.data)
        },

        contarOrdenFr: function () { 
            API 
            .get('verificar_orden_cantidad_almacen')
            .then(respuesta=>{
                let validar = this.contarOrdenesFR = respuesta.data.contarOrdenesFR
                 if (validar === 0) {
                    this.verificarOrdenFr = false;
                    this.mensaje = true
                 } else if (validar >=1) {
                    this.verificarOrdenFr = true;
                    this.mensaje = false
                 }
            }) 
        },

        mostrarVistaArticulos: function () { 
            this.datos = true
            API 
            .get('vista_orden_compra')
            .then(respuesta=>{
                this.desserts = respuesta.data.data
                this.datos = false
            })
        },

       
        mensajeEditarFR: function (aprobado) { 
            
            Swal.fire( 
                { 
                    icon:'success',
                    title:'Genial!',
                    text: aprobado,
                    showConfirmButton: false,
                    timer: 3000
                }
            )
        },

        verificarCantidad: function (index){ 
            if (this.editedItem.articulosFR[index].cantidad_pedida > this.editedItem.articulosFR[index].cantidad_almacen) {
                this.editedItem.articulosFR[index].alert = true
                this.btnGuardar = true
                this.$set(
                this.editedItem.articulosFR,
                index,
                this.editedItem.articulosFR[index]
                );
            } else if (this.editedItem.articulosFR[index].cantidad_pedida <= this.editedItem.articulosFR[index].cantidad_almacen) {
                this.editedItem.articulosFR[index].alert = false
                this.btnGuardar = false
                this.$set(
                this.editedItem.articulosFR,
                index,
                this.editedItem.articulosFR[index]
                );
            }
        },


        mensajeVerificarCantidad: function () { 
            Swal.fire({ 
                icon: 'error',
                title: 'No se puede agregar esta orden, porque no hay cantidad en almacen.',
                confirmButtonColor: '#B71C1C'
            })
        },

        traerLocalizacion: function () { 
            if (this.editedItem.fk_despacho !== null) {
               API 
               .get('depositos_localizacion/' + this.editedItem.fk_despacho)
               .then(respuesta=>{
                   
                   this.editedItem.localizacion = respuesta.data.data.localizacion
                   this.editedItem.deposito = respuesta.data.data.deposito
                   this.editedItem.id_localizacion = respuesta.data.data.id_localizacion
               })

                  
                    API 
                    .get('traerEmpleados/' + this.editedItem.fk_despacho)
                    .then(respuesta1=>{
                        console.log(this.empleados = respuesta1.data.data);
                    });
               
            } else { 
                this.localizaciones.localizacion = null
            }
        },

    

        guardarDatosGenerales: function () { 
            
            if (this.$refs.validacion.validate()) {
                this.loader = 'btnGuardarDatosGenerales'
                this.editedItem.usuario_modifica = this.loginDatos.fk_usuario
                this.editedItem.fk_localizacion = this.editedItem.id_localizacion
                this.editedItem.id_fer_localizacion = this.localizaciones.id_fer_localizacion
                API 
                .put('editar_datos_generales_de_fr', this.editedItem)
                .then(respuesta=>{ 
                    if (respuesta.data.ok) {
                        this.$emit('mostrarOrdenesFR')
                        this.mensajeEditarFR(respuesta.data.aprobado)
                        this.mostrarInformacion()
                    }
                })
            }
        },

        siguiente: function () { 
            if (this.$refs.validacion.validate()) {
                this.e6 = 2
            }
            
        },


        elegirArticulo: function (item) { 
            let {articulosFR} = this.editedItem
            let cant = articulosFR.filter(data=>data.id_detalle === item.id_detalle)
            if (cant.length > 0) {
                Swal.fire({
                    icon: 'info',
                    title: 'Ya existe en la lista',
                    showConfirmButton: false,
                    timer: 1500
                }) 
            } else {
                API
                .get('cantidad_disponible/' + item.id_detalle)
                .then(respuesta=>{
                    this.disponible_almacen = respuesta.data.data[0].disponible_almacen; 
                    if (this.disponible_almacen == 0) {
                        Swal.fire({
                            icon: 'error',
                            title: 'No hay cantidad disponible este artículo en la orden de compra '  + item.orden_compra,
                            showConfirmButton: false,
                            timer: 1500
                        }) 
                    } else {
                        this.editedItem.articulosFR.push({
                            codigo: item.codigo,
                            articulo: item.descripcion,
                            nombre_marca: item.marca,
                            nombre_modelo: item.nombre_modelo,
                            orden_compra: item.orden_compra,
                            cantidad_pedida: 1,
                            id_detalle: item.id_detalle,
                            id_solicitud: item.fk_solicitud,
                            id_articulo: item.fk_articulo,
                            fk_fer_encabe: item.fk_fer_encabe,
                            cantidad_almacen: item.cantidad_almacen,
                            alert:false,

                        })
                    }
                })
            }
           
        },

        guardarDetallesArticulo: function () { 
            if (this.$refs.validarDetalles.validate()) {
                this.loader = 'btnGuardarDetalles'
                 for ( let i = 0; i < this.editedItem.articulosFR.length; i++) {
                 this.editedItem.articulosFR[i].usuario_modifica = this.loginDatos.fk_usuario
                 this.editedItem.articulosFR[i].fk_fer_encabe = this.editedItem.id_fer_encabe
                }

                  API 
                  .put('editar_detalle_fr', this.editedItem)
                  .then(respuesta=>{ 
                      if (respuesta.data.ok) {
                          this.mensajeEditarDetalleArticulo(respuesta.data.exitoso)
                          this.mostrarInformacion()
                      } else if (message) {
                          console.log('respeusta');
                      }
                  })
        }
      
    },

     mensajeEditarDetalleArticulo: function (exitoso) { 
      Swal.fire
      (
        {
          icon: 'success',
          title: 'Genial!',
          text: exitoso,
          showConfirmButton: false,
          timer: 2000
        }
      )
    },


    mensajeErrorCancelar: function (errorCancelar){ 
      Swal.fire({
        icon: 'error',
        title: errorCancelar,
        confirmButtonColor:'#B71C1C'
      
      })
    },

    mensajeError: function (error){ 
      Swal.fire({
        icon: 'error',
        title: error,
        confirmButtonColor:'#B71C1C'
      
      })
    },

     eliminar: function(index,articulo) { 

         if (articulo.id_detalle) {
            if (this.editedItem.articulosFR.filter(data => data.id_detalle !== '').length === 1) {
                Swal.fire({
                    icon: 'error',
                    title: 'No se puede cancelar este artículo, debe quedar un registro en la lista',
                    showConfirmButton:false,
                    timer:1500
                })
                
                return
            }

            if (this.editedItem.articulosFR[index].cantidad_recibida > 0) {
                Swal.fire({
                        icon: 'error',
                        title: 'No se puede eliminar este artículo.',
                        showConfirmButton:false,
                        timer:1500
                    })
            } else if (this.editedItem.articulosFR[index].cantidad_recibida == 0) {
                Swal.fire({ 
                    title:'¿Estas seguro de eliminar este artículo?',
                    icon:'warning',
                    showCancelButton: true,
                    confirmButtonColor:'#3085d6',
                    confirmButtonText:'Sí',
                    cancelButtonText:'No',
                    cancelButtonColor: '#d33',
                }).then((result) =>{ 
                    if (result.isConfirmed) {
                        API
                        .put('cancelar_articulo_fr', this.editedItem.articulosFR[index])
                        .then(respuesta=>{
                            if (respuesta.data.ok) {
                                this.mensajeCancelarArticuloExistoso(respuesta.data.mensajeAprobado)
                                this.mostrarInformacion()
                            } else if (respuesta.data.ok == false) {
                                this.mensajeErrorCancelar(respuesta.data.errorCancelar) ||  this.mensajeError(respuesta.data.error)
                            } 
                        })
                    }
                })
            } else { 
                if (this.editedItem.articulosFR.length > 1) {
                    this.editedItem.articulosFR.splice(index, 1)
                } 
         
            }

         } 
        
     },

     mensajeCancelarArticuloExistoso: function (mensajeAprobado) {
      Swal.fire
        (
          {
            icon: 'success',
            title: 'Genial!',
            text: mensajeAprobado,
            showConfirmButton: false,
            timer: 2000
          }
        )
    },

     imprimir: function() { 
       
         this.loader = 'btnGenerarPDF'
          const doc = new jsPDF();
            
            doc.setFont("helvetica", "bold");
            doc.setFontSize(10);
            doc.text(100, 20, this.datosPDF.republica, 'center')
            doc.setFontSize(10);
            doc.text(100, 30, this.datosPDF.ministerio, 'center')
            doc.setFontSize(10);
            doc.text(100, 40, this.datosPDF.direccion, 'center')
            doc.setFontSize(10);
            doc.text(100, 45, this.datosPDF.formulario, 'center').setFont(undefined, 'bold');

            //Unidad solicitante
            doc.setFontSize(8);
            doc.text(10, 55, this.datosPDF.unidad_solicitante).setFont(undefined, 'normal');
            doc.text(10, 60, this.editedItem.despacho).setFont(undefined, 'bold');

            //Departamento entregante
            doc.setFontSize(8);
            doc.text(10, 68, this.datosPDF.departamento_entregante).setFont(undefined, 'normal');
            doc.text(60, 68, this.editedItem.entregado_por).setFont(undefined, 'bold');

            //Fecha de entrega
           /*  var fecha = new Date(this.editedItem.fecha_entrega);
            var options = { year: "numeric", month: "long", day: "numeric"}; */
            doc.text(10, 77, this.datosPDF.fecha_entrega).setFont(undefined, 'normal');
            if (this.fecha_entrega == null) {
                this.fecha_entrega = ''
            } else { 
                doc.setFontSize(8);
                doc.text(45, 77, this.fecha_entrega).setFont(undefined, 'bold');
            }
          
            //Lugar de entrega
            doc.setFontSize(8);
            doc.text(10, 86, this.datosPDF.lugar_entrega).setFont(undefined, 'normal');
            doc.text(45, 86, this.editedItem.lugar_entrega).setFont(undefined, 'bold');

            //Descripcion de los activos a entregar
            doc.setFontSize(8);
            doc.text(10, 96, this.datosPDF.descripcion_activos).setFont(undefined, 'bold');

            //Quien entrega
            doc.setFontSize(10);
            doc.text(10, 265, this.datosPDF.quien_recibe).setFont(undefined, 'normal');
            doc.text(10, 270, this.editedItem.recibido_por).setFont(undefined, 'bold');


            //Linea de quien recibe
            doc.line(10, 260, 60, 260).setFont(undefined, 'bold');
            doc.setLineWidth(0.1);

            //Quien entrega
            doc.setFontSize(10);
            doc.text(10, 245, this.datosPDF.quien_entrega).setFont(undefined, 'normal');

            //Linea de quien entrega
            doc.line(10, 240, 60, 240).setFont(undefined, 'bold');
            doc.setLineWidth(0.1);

            //VB. encargado responsable 1
            doc.setFontSize(10);
            doc.text(130, 245, this.datosPDF.vb_encargado_responsable).setFont(undefined, 'normal');

            //Linea de encargado responsable 1
            doc.line(130, 240, 198, 240).setFont(undefined, 'bold');
            doc.setLineWidth(0.1);

            //VB. encargado responable 2
            doc.setFontSize(10);
            doc.text(130, 265, this.datosPDF.vb_encargado_responsable_2).setFont(undefined, 'normal');
            doc.text(130, 270, this.editedItem.aprobado_por).setFont(undefined, 'bold');
            
            //Linea de encargado responsable 2
            doc.line(130, 260, 198, 260).setFont(undefined, 'bold');
            doc.setLineWidth(0.1);

            //Número de control del FR
            doc.setFontSize(10);
            doc.text(160, 30, this.datosPDF.no_control).setFont(undefined, 'normal');
            doc.setTextColor(255, 0, 0);
            doc.text(180, 30, this.editedItem.no_control).setFont(undefined, 'bold');

             let activosPDF = []
             let arrayDatos = []
            for ( let i = 0; i < this.editedItem.articulosFR.length; i++) {
                 arrayDatos[0] = this.editedItem.articulosFR[i].articulo
                 arrayDatos[1] = this.editedItem.articulosFR[i].cantidad_pedida
                 arrayDatos[2] = this.editedItem.articulosFR[i].nombre_marca
                 arrayDatos[3] = this.editedItem.articulosFR[i].nombre_modelo
                 activosPDF.push(arrayDatos)
                 arrayDatos = []
            }

            doc.autoTable({ 
                margin: { top: 100, rigth: 100, bottom: 30 },
                theme: 'grid',
                tableWidth: 'auto',
                head: [['Dispositivo', 'Cantidad', 'Marca', 'Modelo']],
                body: activosPDF
            })

            doc.addImage(mpImg, "PNG", 15, 10, 25, 25);
            doc.addImage(logoSPA, "PNG", 45, 10, 25, 25);
            doc.save(this.editedItem.no_control);
     }

    }
}
</script>
<style>
.my-input input{
  text-transform: uppercase;
  
}

custom-loader {
    animation: loader 1s infinite;
    display: flex;
  }

  #cabeceraTituloFR{
    padding: 13px;
    border-left: 15px solid#1F618D;
  }

  #tituloFR{
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif;
    font-size: 15px;   
  }

  #datosFr{
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif;  
    font-size:15px;
  }

  #campoRequeridoFr{
    font-family: "Trebuchet MS", Helvetica, sans-serif;  
    font-size: 15px;
    color: black; 
  }


  @-moz-keyframes loader {
    from {
      transform: rotate(0);
    }
    to {
      transform: rotate(360deg);
    }
  }
  @-webkit-keyframes loader {
    from {
      transform: rotate(0);
    }
    to {
      transform: rotate(360deg);
    }
  }
  @-o-keyframes loader {
    from {
      transform: rotate(0);
    }
    to {
      transform: rotate(360deg);
    }
  }
  @keyframes loader {
    from {
      transform: rotate(0);
    }
    to {
      transform: rotate(360deg);
    }
  }

</style>