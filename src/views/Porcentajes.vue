<template>
   <v-app style="background:#ECEFF1;">
     <v-container>
         <v-card class="mt-5">
             <v-toolbar  height="100" flat class="elevation-1">
                 <v-toolbar-title class="mx-auto mt-10">
                    <div class="text-center">
                        <h3 class="text-h6">{{formTitulo.toUpperCase()}}</h3>
                    </div>
                 </v-toolbar-title>
             </v-toolbar>
                <v-card-text>
                    <v-form ref="validarRegistro">
                        <v-container>
                            <span class="text-lg-h6">Campos requeridos*</span>
                            <v-row>
                                <v-col
                                    cols="12"
                                    sm="6"
                                    md="3"
                                >
                                    <v-text-field
                                    v-model="editedItemPocentajes.tipo_porcentaje"
                                    label="Tipo de porcentaje *"
                                    color="blue darken-4"
                                    class="caption my-input mt-5"  
                                    maxlength="10" 
                                    autocomplete="off" 
                                    clearable
                                    type="text"
                                    :rules="$rules.required"
                                    >
                                    </v-text-field>
                                </v-col>
                                <v-col
                                    cols="12"
                                    sm="6"
                                    md="7"
                                >
                                    <v-text-field
                                    v-model="editedItemPocentajes.descripcion"
                                    label="Descripción del porcentaje *"
                                    color="blue darken-4"
                                    class="caption my-input mt-5"  
                                    maxlength="35" 
                                    autocomplete="off" 
                                    clearable
                                    type="text"
                                    :rules="$rules.required"
                                    >
                                    </v-text-field>
                                </v-col>
                                
                                <v-col
                                    cols="12"
                                    sm="6"
                                    md="2"
                                >
                                    <v-text-field
                                    v-model="editedItemPocentajes.porcentaje"
                                    label="Porcentaje *"
                                    color="blue darken-4"
                                    class="caption my-input mt-9"  
                                    maxlength="80" 
                                    dense
                                    autocomplete="off" 
                                    prefix="%"
                                    type="number"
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
                                    v-model="menuFinicial"
                                    :close-on-content-click="false"
                                    :nudge-left="10"
                                    transition="fab-transition"
                                    offset-y
                                    min-width="auto" 
                                >
                                    <template v-slot:activator="{on, attrs}">
                                     <v-text-field
                                        v-model="fecha_inicial"
                                        label="Periodo de inicio *"
                                        prepend-inner-icon="mdi-calendar"
                                        readonly
                                        color="blue darken-4"
                                        class="caption my-input"
                                        v-on="on"
                                        dense
                                        v-bind="attrs"
                                        :rules="$rules.required"
                                     >
                                     </v-text-field>
                                    </template>
                                    <v-date-picker
                                        v-model="editedItemPocentajes.fecha_inicial"
                                        @input="menuFinicial = false"
                                        color="blue darken-4"
                                        locale="es"
                                        class="caption" 
                                        :max="nowDate"
                                       
                                    >
                                    </v-date-picker>
                                </v-menu>
                                </v-col>
                                <v-col>
                                  <v-tooltip top>
                                    <template v-slot:activator="{ on, attrs }">
                                        <v-btn
                                            color="blue darken-4"
                                            class="white--text mt-2"
                                            v-bind="attrs"
                                            v-on="on"
                                            sm
                                            :loading="loading"
                                            :disabled="loading"
                                            @click="registrarPorcentaje()"
                                        >
                                            <v-icon color="white" class="mx-1">add</v-icon>
                                            crear
                                        </v-btn>
                                    </template>
                                  <span>Crear porcentaje</span>
                                  </v-tooltip>

                                  <v-tooltip top>
                                    <template v-slot:activator="{ on, attrs }">
                                        <v-btn
                                            color="red"
                                            class="white--text mt-2 mx-3"
                                            v-bind="attrs"
                                            v-on="on"
                                            sm
                                            @click="cancelarPorcentaje()"
                                        >
                                            <v-icon color="white" class="mx-1">remove</v-icon>
                                            limpiar
                                        </v-btn>
                                    </template>
                                  <span>limpiar registro</span>
                                  </v-tooltip>
                                </v-col>
                            </v-row>
                        </v-container>
                    </v-form>
                    <v-toolbar flat class="elevation-1 mt-5" height="70">
                        <v-col
                                cols="3"
                                sm="6"
                            >
                                <v-text-field
                                    v-model="search"
                                    prepend-inner-icon="search"
                                    label="Buscar por descripción y tipo de ITBMS"
                                    single-line
                                    hide-details
                                    class="text-sm-body-2 my-input"
                                    color="blue-grey darken-4" 
                                    autocomplete="off"
                                    clearable 
                                    dense
                                    placeholder="Buscar por descripción y tipo de ITBMS"
                                    outlined
                                >
                                </v-text-field>
                        </v-col>
                    </v-toolbar>
                    <v-data-table
                        no-data-text="No hay porcentajes para mostrar"
                        :search="search"
                        :headers= "campos"
                        :items="porcentajes"
                        class="elevation-1 mt-3"
                        :items-per-page="5"
                        width="100%"
                        :footer-props="{itemsPerPageText: 'ITBMS por páginas'}"
                        :loading="datos"
                        loading-text="Cargando datos por favor espere..."
                        no-results-text="No se encontro ningun resultado"
                    >
                    <template v-slot:[`item.periodo_inical`]="{item}">
                        <span>{{new Date(item.periodo_inicial).toLocaleString()}}</span>
                    </template>

                    <template v-slot:[`item.estatus`]={item}>
                        <v-tooltip left>
                            <template v-slot:activator="{on, attrs}">
                                <v-chip
                                    :color="getColor(item.estatus)"
                                    dark
                                    v-on="on"
                                    v-bind="attrs"
                                >
                                    {{item.estatus}}
                                </v-chip>
                            </template>
                            <span v-if="item.estatus === 'A'">Activo</span>
                            <span v-else-if="item.estatus === 'I'">Inactivo</span>
                            <span v-else-if="item.estatus === 'P'">Pendiente por activar</span>
                        </v-tooltip>
                    </template>

                        <template v-slot:[`item.actions`]="{item}">
                            <v-tooltip v-if="item.estatus === 'A'" top>
                                <template v-slot:activator="{on, attrs}">
                                    <v-icon
                                        class="mr-2"
                                        md
                                        v-on="on"
                                        v-bind="attrs"
                                        v-if="rolesUsuarios.usuarioRol1 === permisoDesactivar.rol"
                                        @click="modificarPorcentaje(item)"
                                    >
                                    mode_edit
                                    </v-icon>
                                </template>
                                <span>{{spanModificarITBMS}}</span>
                            </v-tooltip>

                            <v-tooltip v-if="item.estatus === 'A'" top>
                                <template v-slot:activator="{on, attrs}">
                                    <v-icon
                                        class="mx-3"
                                        md
                                        v-on="on"
                                        v-bind="attrs"
                                        :loading="loadingDesactivar"
                                        :disabled="loadingDesactivar"
                                        v-if="rolesUsuarios.usuarioRol1 === permisoDesactivar.rol"
                                        @click="desactivarPorcentaje(item)"
                                    >
                                    remove_circle_outline
                                    </v-icon>
                                </template>
                                <span>Desactivar</span>
                            </v-tooltip>
                        </template>
                    </v-data-table>
                </v-card-text>
           
                <v-dialog
                            v-model="dialog"
                            max-width="800px"
                            transition="fab-transition"
                        >
                            <v-card>
                                <v-toolbar 
                                    flat
                                    class="elevation-1"
                                    height="100"
                                >
                                    <v-toolbar-title class="mx-auto">
                                    <h3 class="text-h6">{{tituloFormulario.toUpperCase()}}</h3>
                                    </v-toolbar-title>
                                </v-toolbar>

                                <v-form ref="validacion">
                                    <v-card-text>
                                        <v-container>
                                            <v-row>
                                                <v-col
                                                    cols="12"
                                                    sm="6"
                                                    md="3"
                                                >
                                                    <v-text-field
                                                        v-model="editedItem.tipo"
                                                        label="Tipo de porcentaje"
                                                        color="blue-grey darken-4"
                                                        maxlength="100"
                                                        autocomplete="off"
                                                        class="text-sm-body-2 my-input"
                                                        clearable
                                                        :rules="$rules.required"
                                                    >
                                                    </v-text-field>
                                                </v-col>

                                                <v-col
                                                    cols="12"
                                                    sm="6"
                                                    md="9"
                                                >
                                                    <v-text-field
                                                        v-model="editedItem.descripcion"
                                                        label="Descripción del impuesto"
                                                        color="blue-grey darken-4"
                                                        maxlength="100"
                                                        autocomplete="off"
                                                        class="text-sm-body-2 my-input"
                                                        clearable
                                                >
                                                </v-text-field>
                                                </v-col>

                                                <v-col
                                                    cols="12"
                                                    sm="6"
                                                    md="2"
                                                >
                                                    <v-text-field
                                                        v-model="editedItem.porcentaje"
                                                        label="Porcentaje"
                                                        color="blue-grey darken-4"
                                                        maxlength="100"
                                                        autocomplete="off"
                                                        class="text-sm-body-2"
                                                        clearable
                                                        dense
                                                        type="number"
                                                        min="0"
                                                >
                                                </v-text-field>
                                                </v-col>

                                                <v-col 
                                                    cols="12"
                                                    sm="6"
                                                    md="4"
                                                >
                                            
                                                <v-menu 
                                                    v-model="menuFinicialModifica"
                                                    :close-on-content-click="false"
                                                    :nudge-left="80"
                                                    transition="fab-transition"
                                                    offset-y
                                                    min-width="auto" 
                                                >
                                                    <template v-slot:activator="{on, attrs}">
                                                    <v-text-field
                                                        v-model="fecha_inicial_modifica"
                                                        label="Periodo de inicio *"
                                                        prepend-inner-icon="mdi-calendar"
                                                        readonly
                                                        color="blue darken-4"
                                                        class="caption my-input"
                                                        v-on="on"
                                                        dense
                                                        v-bind="attrs"
                                                        
                                                    >
                                                    </v-text-field>
                                                    </template>
                                                    <v-date-picker
                                                        v-model="editedItem.fecha_inicial_modifica"
                                                        @input="menuFinicialModifica = false"
                                                        color="blue darken-4"
                                                        locale="es"
                                                        class="caption"  
                                                        :max="nowDate"

                                                    >
                                                    </v-date-picker>
                                                </v-menu>
                                                </v-col>
                                            </v-row>
                                        </v-container>
                                    </v-card-text>

                                    <v-card-actions>
                                    <v-spacer></v-spacer>
                                        <v-btn 
                                            class="ma-2 white--text"
                                            color="red"
                                            @click="btnCancelar()"
                                            >
                                            Cancelar
                                        </v-btn>
                                        <v-btn 
                                            class="ma-2 white--text"
                                            color="blue darken-4"
                                            :loading="loadingEditar"
                                            :disabled="loadingEditar"
                                            @click="editarPorcentaje()"
                                        
                                            >
                                            Guardar
                                        </v-btn>
                                    </v-card-actions>
                                </v-form>
                            </v-card>
                </v-dialog>
                     
                <v-dialog 
                v-model="dialogDesactivar"
                max-width="600px"
                transition="fab-transition"
                >
                <v-card>
                    <v-toolbar class="elevation-1" height="100">
                        <v-toolbar-title class="mx-auto">
                            <h3 class="text-h6">PERIODO DE FINALIZACIÓN DE PORCENTAJE</h3>
                        </v-toolbar-title>
                    </v-toolbar>
                    <v-card-text>
                        <v-container>
                            <v-form ref="validarFinaliza">
                                <v-row>
                                    <v-col 
                                        cols="12"
                                        sm="6"
                                        md="6"
                                    >
                                
                                    <v-menu 
                                        v-model="menuFinalModifica"
                                        :close-on-content-click="false"
                                        :nudge-buttom="20"
                                        transition="fab-transition"
                                        offset-y
                                        min-width="auto" 
                                    >
                                        <template v-slot:activator="{on, attrs}">
                                        <v-text-field
                                            v-model="fecha_final_modifica"
                                            label="Periodo de finalización"
                                            prepend-inner-icon="mdi-calendar"
                                            readonly
                                            color="blue darken-4"
                                            class="caption mt-8 my-input"
                                            v-on="on"
                                            dense
                                            v-bind="attrs"
                                            :rules="$rules.required"
                                            
                                        >
                                        </v-text-field>
                                        </template>
                                        <v-date-picker
                                            v-model="desactivarEditem.fecha_final"
                                            @input="menuFinalModifica = false"
                                            color="blue darken-4"
                                            locale="es"
                                            class="caption"  
                                            :max="nowDate"
                                            :min="desactivarEditem.fecha_inicial"
                                        >
                                        </v-date-picker>
                                    </v-menu>
                                    </v-col>
                                </v-row>
                            </v-form>
                        </v-container>
                    </v-card-text>
                    <v-card-actions>
                        <v-spacer></v-spacer>  
                        <v-btn
                            color="red"
                            class="white--text"
                            sm
                            @click="cancelarfinalizarPorcentaje()"
                        >
                            cancelar
                        </v-btn>                
                        <v-btn
                            color="blue darken-4"
                            class="white--text"
                            sm
                            @click="finalizarPorcentaje()"
                        >
                            desactivar
                        </v-btn>              
                    </v-card-actions>
                </v-card>
                </v-dialog>

                <v-dialog
                    v-model="detalles"
                    max-width="700px"
                    transition="fab-transition"
                >
                <v-card>
                    <v-toolbar flat>
                        <v-toolbar-title class="mx-auto">Detalles del ITBMS</v-toolbar-title>
                    </v-toolbar>
                    <v-card-text>
                        <span></span>
                    </v-card-text>
                </v-card>
                </v-dialog>
         </v-card>
     </v-container>
   </v-app>
</template>
<script src="sweetalert2.all.min.js"></script>
<script>
import API from '@/api'
import {mapState} from 'vuex'
import 'sweetalert2/dist/sweetalert2.min.css';
export default {
    data () { 
        return { 
            dialog:false,
            detalles:false,
            loader:null,
            loading:false,
            loadingDesactivar:false,
            dialogDesactivar:false,
            loadingEditar:false,
            activo:'Activo',
            inactivo:'Inactivo',
            search:'',
            nowDate: new Date().toISOString().slice(0,10),
            date: new Date(), 
            minimoFechaInicial:new Date().toISOString().slice(0,10),
            datos:true,
            menuFinicial: false,
            fechaInicial: (new Date(Date.now() - (new Date()).getTimezoneOffset() * 60000)).toISOString().substr(0, 10),
            modalInicial:false,

            menuFinicialModifica: false,
            fechaInicialModifica: (new Date(Date.now() - (new Date()).getTimezoneOffset() * 60000)).toISOString().substr(0, 10),
            modalInicialModifica:false,

            menuFinalModifica: false,
            fechaFinalModifica: (new Date(Date.now() - (new Date()).getTimezoneOffset() * 60000)).toISOString().substr(0, 10),
            modalFinalModifica:false,
            estado: [
                {
                    id: 'I',
                    descripcion:'Inactivo'
                },

                {
                    id: 'A',
                    descripcion:'Activo'
                },
            ],
            porcentajes:[],
            contarPorcentaje:[],
            estados:[],
            editedIndex: -1,
            editedTitulo:1,
            editedItem: { 
                tipo:'',
                descripcion:'',
                porcentaje:'',
                fecha_inicial_modifica:null,
                usuario:''
               
            },

            editemStatus: {
                estado:'A'
            },

            desactivarEditem:{ 
                estado:'I',
                usuario:'',
                fecha_final: (new Date(Date.now() - (new Date()).getTimezoneOffset() * 60000)).toISOString().substr(0, 10)
            },

            editedItemPocentajes:{ 
                tipo_porcentaje:'',
                descripcion:'',
                porcentaje:'',
                fecha_inicial:'',
                usuario:''
            },
            campos: [
                {text: 'Tipo de porcentaje', value:'tipo',  class:'blue-grey lighten-4',},
                {text: 'Descripcion', value:'descripcion',  class:'blue-grey lighten-4'},
                {text: 'Periodo inicial (Año-Mes-Día)', value:'periodo_inicial',  class:'blue-grey lighten-4', filterable:false},
                {text: 'Porcentaje', value:'porcentaje',  class:'blue-grey lighten-4', filterable:false},
                {text: 'Estatus', value:'estatus',  class:'blue-grey lighten-4', filterable:false},
                {text: 'Acciones', value:'actions', sortable: false,  class:'blue-grey lighten-4'}
            ],

           /*  //Roles depermisos
            usuarioRol1:'1',
            usuarioRol2:'2' */



        }
    },

    watch: {
      loader () {
        const l = this.loader
        this[l] = !this[l]

        setTimeout(() => (this[l] = false), 2000)

        this.loader = null
      },
    },

    computed: {
        ...mapState(['loginDatos', 'rolesUsuarios']),

        formTitulo () { 
            return this.editedTitulo === 1 ? 'formulario de crear de porcentajes' : ''
        },

        spanModificarITBMS() { 
            return this.editedTitulo === 1 ? 'Modificar' : ''
        },

        tituloFormulario () { 
            return this.editedTitulo === 1 ? 'formulario de editar itbms' : ''
        },

        
        fecha_inicial: { 
            get() { 
                if (this.editedItemPocentajes.fecha_inicial > (new Date(Date.now() - (new Date()).getTimezoneOffset() * 60000)).toISOString().substr(0, 10)) {
                Swal.fire({
                    icon: 'error',
                    title: 'Usted se excede de la fecha actual',
                    confirmButtonColor:'#B71C1C'
                }) 
                } else { 
                     return this.formatoFechaInicial(this.editedItemPocentajes.fecha_inicial)
                }
               
            },

            set() { 
                this.editedItemPocentajes.fecha_inicial = null
            }
        },

        fecha_inicial_modifica: { 
            get() { 
                return this.formatoFechaInicialModifica(this.editedItem.fecha_inicial_modifica)
            },

            set() { 
                this.editedItem.fecha_inicial_modifica = null
            }
        }, 

        fecha_final_modifica: { 
            
            get() { 
                return this.formatoFechaFinalModifica(this.desactivarEditem.fecha_final)
            },

            set() { 
                this.desactivarEditem.fecha_final = null
            }
        },


        fechaInicio () { 
            return this.formatoFechaInicial(this.fechaInicial)
        },

        fechaInicioModifica () { 
            return this.formatoFechaInicialModifica(this.fechaInicialModifica)
        },

        fechaFinallizacionModifica () { 
            return this.formatoFechaFinalModifica(this.fechaFinalModifica)
        },

        getEndDate() {
           new Date().toISOString().slice(0,10)
        },

        permisoDesactivar () { 
            return this.loginDatos
            
        },

     
       

    },


    mounted() { 
        this.mostrarPorcentajes();
       
    },


    methods: { 
       
       Initialize () { 
           this.porcentajes = [
               
           ]

           
       },

       mostrarPorcentajes: function () { 
           this.datos = true
           API
           .get('porcentajes')
           .then(resp => { 
               this.porcentajes = resp.data.data
               this.datos = false
           })
           
       },

      
       getColor: function (estatus) {
        if (estatus == 'A')  return 'green'
        else if (estatus == 'I') return 'red'
        else return 'orange'
       
      },

      modificarPorcentaje: function(item) { 
         
          this.editedItem.tipo = item.tipo 
          this.editedItem.id_porcentaje = item.id_porcentaje
          this.editedItem.porcentaje = item.porcentaje
          this.editedItem.descripcion = item.descripcion
          this.editedItem.estatus = item.estatus
          this.editedItem.fecha_inicial_modifica = item.periodo_inicial
          this.dialog = true
         
      },

     

    mensajeExisteActivarPorcentaje: function (errorActivar) { 
        Swal.fire({ 
            icon:'error',
            title: errorActivar,
            confirmButtonColor:'#B71C1C'
        })

      },

    mensajeActivarPorcentaje: function (mensajeActivar) { 
        Swal.fire
        (
            {
            icon: 'success',
            title: 'Genial!',
            text: mensajeActivar,
            showConfirmButton: false,
            timer: 2000
            }
        )
        },

     desactivarPorcentaje: function (item) { 
      
         this.desactivarEditem.id_porcentaje = item.id_porcentaje
         this.desactivarEditem.fecha_inicial = item.periodo_inicial
         this.desactivarEditem.fecha_final = (new Date(Date.now() - (new Date()).getTimezoneOffset() * 60000)).toISOString().substr(0, 10)
         this.desactivarEditem.fecha_final = (new Date(Date.now() - (new Date()).getTimezoneOffset() * 60000)).toISOString().substr(0, 10),
         this.desactivarEditem.usuario = this.loginDatos.fk_usuario
         this.loader = 'loadingDesactivar'
       API 
       .get('contarPorcentaje')
       .then(respuesta=> {
            this.contarPorcentaje = respuesta.data.totalActivo
                if (this.contarPorcentaje === 1) {
                   Swal.fire({
                    icon: 'error',
                    title: 'No se puede desactivar este porcentaje debe de tener uno activo en el sistema.',
                    confirmButtonColor:'#B71C1C'
                    
                    })
                } else if (this.contarPorcentaje > 1) {
                     this.dialogDesactivar = true
                }
       }
       
       )
    
     },

     finalizarPorcentaje: function () { 
          
          this.dialogDesactivar = false
        if (this.$refs.validarFinaliza.validate()) {
             Swal.fire({
                title: 'Estas seguro de desactivar este porcentaje?',
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Sí',
                cancelButtonText:'No'
            }).then((result) => {
            if (result.isConfirmed) {
              
                API 
                .put('desActivar', this.desactivarEditem)
                .then(respuesta=>{ 
                    if (respuesta.data.ok) {
                        this.mostrarPorcentajes()
                        this.mensajeFinalizaPorcentaje(respuesta.data.desaActivar)
                        this.dialogDesactivar = false
                        this.resetFinalizaPorcentaje();
                    }
                })
                } else if (result.dismiss) {
                    this.resetFinalizaPorcentaje();
                    this.dialogDesactivar = false
                   
                }
            })
        }
        
     },

    mensajeFinalizaPorcentaje: function (desaActivar) { 
        Swal.fire
        (
            {
            icon: 'success',
            title: 'Genial!',
            text: desaActivar,
            showConfirmButton: false,
            timer: 2000
            }
        )
        },

    resetFinalizaPorcentaje: function () { 
        this.$refs.validarFinaliza.reset();
        this.$refs.validarFinaliza.resetValidation();
      },

      cancelarfinalizarPorcentaje: function () { 
          this.dialogDesactivar = false
          this.resetFinalizaPorcentaje();
      },

      btnCancelar: function() { 
          this.dialog = false;
      },

      btnDetalles: function () { 
          this.detalles = true
      },

    formatoFechaInicial (fechInicial) {
      if (!fechInicial) return null

      const [year, month, day] = fechInicial.split('-')
      return `${day}/${month}/${year}`
    },

    formatoFechaInicialModifica (fechaInicialModifica) {
      if (!fechaInicialModifica) return null

      const [year, month, day] = fechaInicialModifica.split('-')
      return `${day}/${month}/${year}`
    },

    formatoFechaFinalModifica (fechaFinalModifica) {
      if (!fechaFinalModifica) return null

      const [year, month, day] = fechaFinalModifica.split('-')
      return `${day}/${month}/${year}`
    },

    registrarPorcentaje: function () { 
       
        this.editedItemPocentajes.usuario = this.loginDatos.fk_usuario
        if (this.$refs.validarRegistro.validate()) {
             this.loader = 'loading'
             API 
            .post('porcentajes', this.editedItemPocentajes)
            .then(respuesta => { 
                if (respuesta.data.ok) {
                    this.mostrarPorcentajes()
                    this.mensajeRegistraPorcentaje(respuesta.data.aprobado)
                    this.reset();
                } else { 
                    this.mensajeVerificarPorcentaje(respuesta.data.verificar)
                }
            })
        }
    },

    reset: function () { 
            this.$refs.validarRegistro.reset();
            this.$refs.validarRegistro.resetValidation();
      },

     mensajeRegistraPorcentaje: function (aprobado) { 
        Swal.fire
        (
            {
            icon: 'success',
            title: 'Genial!',
            text: aprobado,
            showConfirmButton: false,
            timer: 2000
            }
        )
        },

    cancelarPorcentaje: function () { 
        return this.reset();
    },

    editarPorcentaje: function () { 
        console.log(this.editedItem)
         this.editedItem.usuario = this.loginDatos.fk_usuario
        if (this.$refs.validacion.validate()) {
            this.loader = 'loadingEditar'
            API 
            .put('editarPorcentaje', this.editedItem)
            .then(respuesta=>{ 
                if (respuesta.data.ok) {
                    this.mostrarPorcentajes()
                    this.dialog = false
                    this.mensajeEditarPorcentaje()
                } else { 

                }
            })
        }
       
    },

    mensajeEditarPorcentaje: function (modificado) { 
        Swal.fire
        (
            {
            icon: 'success',
            title: 'Genial!',
            text: modificado,
            showConfirmButton: false,
            timer: 2000
            }
        )
        },

        mensajeVerificarPorcentaje: function (verificar) { 
            Swal.fire({ 
                icon:'error',
                title: verificar,
                confirmButtonColor:'#B71C1C'
            })
        },

      

    }
}
</script>
<style>
  .custom-loader {
    animation: loader 1s infinite;
    display: flex;
  }

  .my-input input{
  text-transform: uppercase;
  font-size: 12px;
  font-family: Arial, Helvetica, sans-serif;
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
