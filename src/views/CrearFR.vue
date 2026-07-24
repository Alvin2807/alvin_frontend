<template>
   <v-app style="background:#D5DBDB;">
       <v-container>
           <v-card class="elevation-0 mt-5">
               <v-toolbar class="elevation-0"  id="cabeceraTituloFR">
                <div class="text-center">
                    <h3 id="tituloFR">{{tituloFormulario.toUpperCase()}}</h3>
                </div>
               </v-toolbar>
               <v-divider></v-divider>
               
               <v-card-text>
                <v-alert
                    dense
                    outlined
                    type="error"
                    v-if="mensaje"
                >
                   No se puede crear un FR, porque no  <strong>existe</strong> ningun artículo confirmado en <strong>almacen.</strong>
                </v-alert>
                <v-alert
                    dense
                    outlined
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
                        <span id="campoRequeridoFr">Campos requeridos*</span>
                        <v-form ref="validacion">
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
                                    md="6"
                                    >
                                        <v-text-field
                                            v-model="localizaciones.localizacion"
                                            color="#1A5276"
                                            label="Localización Predeterminada*"
                                            class="caption my-input"
                                            no-data-text="No hay datos disponibles"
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
                                    md="6"
                                >
                                <v-text-field
                                    v-model="unidadesAlmacen.descripcion"
                                    dense
                                    label="Departamento entregante"
                                    color="#1A5276"
                                    class="caption my-input"
                                    maxlength="100"
                                    autocomplete="off"
                                    readonly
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
                                            v-model="unidadesAlmacen.direccion"
                                            dense
                                            label="Lugar de entrega"
                                            color="#1A5276"
                                            class="caption my-input"
                                            maxlength="100"
                                            autocomplete="off"
                                            readonly
                                            :rules="$rules.required"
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
                                        :min="nowDate"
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
                                        item-value="nombre_empleado"
                                        dense
                                        label="Solicitado por*"
                                        color="#1A5276"
                                        class="caption my-input"
                                        clearable
                                        input="text"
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
                                        :items="empleadosAprobadoPor"
                                        item-text="nombre_empleado"
                                        item-value="nombre_empleado"
                                        dense
                                        label="Aprobado por*"
                                        color="#1A5276"
                                        class="caption my-input"
                                        no-data-text="No hay datos disponibles"
                                        clearable
                                        input="text"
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
                                        input="text"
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


                    <v-btn
                        color="#2980B9"
                        class="mt-5 white--text"
                        @click="siguiente()"
                    >
                        siguiente
                        <v-icon class="mx-1">skip_next</v-icon>
                    </v-btn>
                    <v-btn 
                        color="red"
                        class="mt-5 mx-3 white--text"
                        @click="limpiar()"
                    >
                        limpiar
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
                                    <h3 class="mt-3 red--black">{{articulo.descripcion}}</h3>
                                </v-toolbar>
                                <v-row class="mt-3 mx-3">
                                    <span class="font-weight-medium">Código
                                        <p>{{articulo.codigo}}</p>
                                    </span>

                                    <span class="mx-3 font-weight-medium">Artículo
                                        <p>{{articulo.descripcion}}</p>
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

                                    <span class="mx-3 font-weight-medium">Cantidad pedida
                                        <p>{{articulo.cantidad_pedida}}</p>
                                    </span>

                                    <span class="mx-3 font-weight-medium">Cantidad pendiente
                                        <p>{{articulo.cantidad_pendiente}}</p>
                                    </span>

                                    <v-col
                                        cols="12"
                                        sm="6"
                                        md="2"
                                        >
                                        <v-text-field
                                            v-model="articulo.cantidad_solicitar"
                                            label="Cant. a solicitar"
                                            color="#1A5276"
                                            class="caption my-input"
                                            autocomplete="off"
                                            maxlength="100"
                                            type="number"
                                            min="1"
                                            :max="articulo.cantidad_pedida"
                                            dense
                                            :rules="numberRule"
                                            @input="verificarCantidad(index)"
                                        >
                                        </v-text-field>
                                    </v-col>
                                </v-row>
                                <v-row>
                                    <v-alert
                                        v-if="articulo.alert"
                                        dense
                                        type="error"
                                        class="mx-5"
                                        >
                                        La cantidad a solicitar se excede de la cantidad pendiente
                                    </v-alert>
                                </v-row>

                                <div>
                                    <v-tooltip top>
                                        <template v-slot:activator="{on, attrs}">
                                            <v-btn
                                                text
                                                class="white--text elevation-0 mt-3"
                                                color="red"
                                                v-on="on"
                                                v-bind="attrs"
                                                @click="eliminar(index)"
                                            >
                                            <v-icon class="mx-1">delete_forever</v-icon>
                                            eliminar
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
                            class="elevation-0 mt-3"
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
                        color="#2980B9"
                        class="mt-5 white--text"
                        @click="e6 = 1"
                    >
                        atras
                        <v-icon class="mx-1">skip_previous</v-icon>
                    </v-btn>
                    <v-btn
                        color="#1A5276"
                        class="white--text mt-5 mx-3"
                        :disabled="isDisabledRegistrar"
                        :loading="btnRegistrarCargar"
                        @click="registrarFR()"
                        >
                        registrar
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
import {mapState ,mapActions} from 'vuex'
import 'sweetalert2/dist/sweetalert2.min.css';
export default {
    data() {
        return {
             e6: 1,
             titulo:-1,
             overlay:false,
             btnRegistrarCargar:false,
             disponible_almacen:[],
             loader: null,
             opacity:0,
             count:'',
             contador:[],
             datos:'',
             mensajeSalir:true,
             btnArticulo:true,
             search:'',
             isDisabled: true,
             dialogBuscarArticulo:false,
             verificarOrdenFr:true,
             mensajeLocalizacion:false,
            /*  mensajeFR:false, */
             mensaje:false,
             menuFechaEntrega:'',
             isDisabledRegistrar: false,
             unidadSolicitante:[],
             unidadesAlmacen:{},
             empleados:[],
             empleadosAprobadoPor:[],
             listadoOrden:[],
             articulos:[],
             ordenesFR:[],
             totalPrederteminadas:[],
             localizaciones:{},
             desserts:[],
             contadorFR:{},
             headers: 
            [
                {
                text: 'Código',
                align: 'start',
                sortable: false,
                value: 'codigo',
                },
                { text: 'Artículo', value: 'descripcion'},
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
                    usuario_crea:'',
                    articulosFR:
                    [
                        {
                            codigo:'',
                            id_solicitud:'',
                            id_detalle:'',
                            descripcion:'',
                            id_articulo:'',
                            nombre_marca:'',
                            nombre_modelo:'',
                            cantidad_pedida: '',
                            cantidad_solicitar:'',
                            alert:false,

                        }
                    ],
                     
                },
                nowDate: new Date().toISOString().slice(0,10),
                numberRule: [
                    value => !!value || 'Campo obligatorio.',
                    v => v > 0 || 'El valor debe ser mayor a cero'
                ],
        }
    },

    mounted() {
        this.mostrarUnidadesSolicitante();
        this.mostrarUnidadAlmacen();
        this.mostrarVistaArticulos()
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
        tituloFormulario () { 
            return this.titulo === -1 ? 'formulario de crear fr' : ''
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
        ...mapActions('FR',['mostrarArticulosFR']),
        mostrarUnidadesSolicitante: function () {
            API 
            .get('depositos_localizaciones_predeterminadas')
            .then(respuesta=>this.unidadSolicitante = respuesta.data.data);
        },

        mostrarUnidadAlmacen: function () { 
            API 
            .get('departamentos_de_almacen')
            .then(respuesta=>this.unidadesAlmacen = respuesta.data.data)
        },


        formatoFechaEntregaFR (fechaFR) {
           if (!fechaFR) return null
           const [year, month, day] = fechaFR.split('-')
           return `${day}/${month}/${year}`
        },


        mostrarVistaArticulos: function () { 
            this.datos = true
            API 
            .get('vista_orden_compra')
            .then(respuesta=>{
                this.desserts = respuesta.data.data
                this.datos = false
            })
            this.editedItem.articulosFR = []
        },


         eliminar: function (index) { 
            this.editedItem.articulosFR.splice(index, 1)  
        
        },

        registrarFR: function () { 
            if (this.editedItem.articulosFR.length == 0) {
                Swal.fire({
                    icon: 'warning',
                    title: 'No hay artículos a transferir al FR',
                    showConfirmButton: false,
                    timer: 1500
                })  
            } else {
               
                if (this.$refs.validarDetalles.validate()) {
                    this.editedItem.usuario_crea = this.loginDatos.fk_usuario
                    this.editedItem.fk_localizacion = this.localizaciones.id_localizacion
                    this.editedItem.lugar_entrega = this.unidadesAlmacen.direccion
                    this.editedItem.entregado_por = this.unidadesAlmacen.descripcion
                    this.loader = 'btnRegistrarCargar'
                    for (let i = 0; i < this.editedItem.articulosFR.length; i++) {
                        var cantidad_solicitar = this.editedItem.articulosFR[i].cantidad_solicitar
                        var cantidad_pendiente = this.editedItem.articulosFR[i].cantidad_pendiente
                        this.editedItem.articulosFR[i].cantidad_solicitar = parseInt(cantidad_solicitar);
                        this.editedItem.articulosFR[i].cantidad_pendiente = parseInt(cantidad_pendiente);
                    }
                    API
                    .post('fr', this.editedItem)
                    .then(respuesta => { 
                        if (respuesta.data.ok) {
                            const {id_fer_encabe} = respuesta.data.data
                            localStorage.setItem('id_fer_encabe', id_fer_encabe);
                            this.$emit('mostrarOrdenesFR')
                            this.mensajeRegistroFR(respuesta.data.aprobado)
                            this.mostrarArticulosFR();
                            this.$router.push({path:'/editar-fr'});
                        }
                        })
                }
            }
        },

        verificarCantidad: function (index) { 
        if (parseInt(this.editedItem.articulosFR[index].cantidad_pendiente) < parseInt(this.editedItem.articulosFR[index].cantidad_solicitar)) {
            this.editedItem.articulosFR[index].alert = true
            this.isDisabledRegistrar = true
            this.$set(
                this.editedItem.articulosFR,
                index,
                this.editedItem.articulosFR[index]
            );

      } else if (parseInt(this.editedItem.articulosFR[index].cantidad_pendiente) >= parseInt(this.editedItem.articulosFR[index].cantidad_solicitar)) {
          this.editedItem.articulosFR[index].alert = false
          this.isDisabledRegistrar = false
          this.$set(
          this.editedItem.articulosFR,
          index,
          this.editedItem.articulosFR[index]
        );
      
      } else if (parseInt(this.editedItem.articulosFR[index].cantidad_solicitar) == '') {
        this.editedItem.articulosFR[index].alert = false
        this.isDisabledRegistrar = true
        this.$set(
            this.editedItem.articulosFR,
            index,
            this.editedItem.articulosFR[index]
        );
      }
        },

        mensajeRegistroFR: function (aprobado) { 
            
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
                    this.localizaciones = respuesta.data.data
               })

                 API 
                    .get('traerEmpleados/' + this.editedItem.fk_despacho)
                    .then(respuesta1=>this.empleados = respuesta1.data.data);
                     API 
                    .get('traerEmpleados/' + this.loginDatos.codigo_despacho)
                    .then(respuesta1=>this.empleadosAprobadoPor = respuesta1.data.data);
            } else { 
                this.localizaciones.localizacion = null
            }
        },


        limpiar: function () { 
            this.$refs.validacion.reset();
            this.$refs.validacion.resetValidation();
            this.mostrarUnidadesSolicitante();
        this.mostrarUnidadAlmacen();
            
        },

        siguiente: function () { 
            if (this.$refs.validacion.validate()) {
                this.e6 = 2
            }
            
        },


        salirArticulo: function () { 
            this.dialogBuscarArticulo = false
        },

        buscarArticulo: function () { 
            this.overlay = true
            setTimeout(() => {
                this.overlay = false
                this.dialogBuscarArticulo = true
                this.mensajeSalir = true
            }, 
            3000
            )
           
        },

        elegirArticulo: function (item) { 
            let {articulosFR} = this.editedItem
            let cant = articulosFR.filter(data =>data.id_detalle === item.id_detalle)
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
                            descripcion: item.descripcion,
                            nombre_marca: item.marca,
                            nombre_modelo: item.modelo,
                            orden_compra: item.orden_compra,
                            cantidad_pedida: item.cantidad_almacen,
                            cantidad_solicitar: 1,
                            cantidad_pendiente: this.disponible_almacen,
                            id_detalle: item.id_detalle,
                            id_solicitud: item.fk_solicitud,
                            id_articulo: item.fk_articulo,
                            alert:false,
                        })
                    }
                })
            }
        },
    },
}
</script>
<style>
.my-input input{
  text-transform: uppercase;
  
}

.custom-loader {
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

  #tituloModalFr{
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif;
    font-size: 15px;   
    padding: 10px;
  }

  #campoRequeridoFr{
    font-family: "Trebuchet MS", Helvetica, sans-serif;  
    font-size: 15px;
    color: black; 
  }

  #datosFr{
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif;  
    font-size:15px;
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