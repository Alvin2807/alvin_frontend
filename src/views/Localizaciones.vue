<template>
   <v-app style="background:#D5DBDB;">
     <v-container>
         <v-card class="elevation-0 mt-5">
            <v-toolbar class="elevation-0" id="cabeceraTitulo">
               <div>
                    <h3 id="titulo">{{tituloFormulario.toUpperCase()}}</h3>
               </div>
            </v-toolbar>
            <v-divider></v-divider>
            <v-card-text>
                <v-tabs>
                    <v-tab
                     v-if="rolesUsuarios.usuarioRol1 ===  permisoDesactivar.rol"
                    >
                      <h3 id="datosTab">localizaciones de otro despacho</h3>
                    </v-tab>
                    <v-tab-item>
                        <v-toolbar class="elevation-0">
                            <v-spacer></v-spacer>
                            <v-col 
                                cols="12"
                                sm="3"
                            >
                                <v-text-field
                                    v-model="search"
                                    label="Busqueda"
                                    single-line
                                    hide-details
                                    dense
                                    class="caption"
                                    color="#1A5276"  
                                    clearable
                                    placeholder="Buscar"
                                    append-icon="mdi-magnify"
                                    >
                                </v-text-field>
                            </v-col>
                        </v-toolbar>
                        <v-data-table
                            :headers="headers"
                            :items="desserts"
                            :search="search"
                            class="elevation-0"
                            no-results-text="No se encontro ningun resultado"
                            no-data-text="No hay localizaciones para mostrar"
                            locale="es"
                            :footer-props="{itemsPerPageText:'Localizaciones por páginas'}"
                            :items-per-page="10"
                            :loading="cargarDatos"
                            loading-text="Cargando localizaciones por favor espere..."
                        >
                            <template v-slot:[`item.estado`]="{ item }">
                            <v-tooltip top>
                                <template v-slot:activator="{on,attrs}">
                                    <v-chip
                                        :color="getColor(item.estado)"
                                        dark
                                        v-on="on"
                                        v-bind="attrs"
                                    >
                                    {{ item.estado}}
                                    </v-chip>
                                </template>
                                <span v-if="item.estado === 'A'">Activo</span>
                                <span v-if="item.estado === 'P'">Predeterminado</span>
                            </v-tooltip>
                        
                            </template>
                            <template v-slot:[`item.actions`]="{ item }">
                                <v-tooltip top>
                                    <template v-slot:activator="{on,attrs}">
                                        <v-btn
                                            small
                                            fab
                                            text
                                            v-on="on"
                                            v-bind="attrs"
                                            class="mx-2 elevation-0"
                                            color="#1E3FC6"
                                            v-if="rolesUsuarios.usuarioRol1 ===  permisoDesactivar.rol"
                                            @click="opciones(item)"
                                        >
                                        <v-icon>mdi-dots-vertical</v-icon>
                                        </v-btn>
                                        <v-overlay :value="overlay" :opacity="opacity">
                                        <v-progress-circular
                                            indeterminate
                                            size="200"
                                            color="#1A5276"
                                            dark
                                            width="15"
                                        >
                                        </v-progress-circular>
                                        </v-overlay>
                                    </template>
                                    <span>Opciones</span>
                                </v-tooltip>
                            </template>  
                        </v-data-table>
                        
                    </v-tab-item>

                    <v-tab>
                        <h3 id="datosTab">Mís localizaciones</h3>
                    </v-tab>

                    <v-tab-item>
                         <v-toolbar class="elevation-0">
                            <v-spacer></v-spacer>
                            <v-col 
                                cols="12"
                                sm="3"
                            >
                                <v-text-field
                                    v-model="buscar"
                                    label="Busqueda"
                                    single-line
                                    hide-details
                                    dense
                                    class="caption"
                                    color="#1A5276"  
                                    clearable
                                    placeholder="Buscar"
                                    append-icon="mdi-magnify"
                                    >
                                </v-text-field>
                            </v-col>
                        </v-toolbar>
                        <v-data-table
                            :headers="camposMisLocalizaciones"
                            :items="misLocalizaciones"
                            :search="buscar"
                            class="elevation-0"
                            no-results-text="No se encontro ningun resultado"
                            no-data-text="No hay localizaciones para mostrar"
                            locale="es"
                            :footer-props="{itemsPerPageText:'Localizaciones por páginas'}"
                            :items-per-page="10"
                            :loading="datos"
                            loading-text="Cargando localizaciones por favor espere..."
                        >
                            <template v-slot:[`item.estado`]="{ item }">
                            <v-tooltip top>
                                <template v-slot:activator="{on,attrs}">
                                    <v-chip
                                        :color="getColor(item.estado)"
                                        dark
                                        v-on="on"
                                        v-bind="attrs"
                                    >
                                    {{ item.estado}}
                                    </v-chip>
                                </template>
                                <span v-if="item.estado === 'A'">Activo</span>
                                <span v-if="item.estado === 'P'">Predeterminado</span>
                            </v-tooltip>
                        
                            </template>
                            <template v-slot:[`item.actions`]="{ item }">
                                <v-tooltip top>
                                    <template v-slot:activator="{on,attrs}">
                                        <v-btn
                                            small
                                            fab
                                            text
                                            v-on="on"
                                            v-bind="attrs"
                                            class="mx-2 elevation-0"
                                            color="#1E3FC6"
                                            v-if="rolesUsuarios.usuarioRol1 ===  permisoDesactivar.rol"
                                            @click="opciones(item)"
                                        >
                                        <v-icon>mdi-dots-vertical</v-icon>
                                        </v-btn>
                                        <v-overlay :value="overlay" :opacity="opacity">
                                        <v-progress-circular
                                            indeterminate
                                            size="200"
                                            color="#1A5276"
                                            dark
                                            width="15"
                                        >
                                        </v-progress-circular>
                                        </v-overlay>
                                    </template>
                                    <span>Opciones</span>
                                </v-tooltip>
                            </template>  
                        </v-data-table>

                    </v-tab-item>

                </v-tabs>
            </v-card-text>
            
         </v-card>
     </v-container>

     <v-dialog
        v-model="dialogOpciones"
        max-width="1200px"
        transition="fab-transition"
        persistent
     >
        <v-card>
            <v-toolbar class="elevation-0">
                <div class="text-left">
                    <h3 id="titulo">{{formTituloDialog.toUpperCase()}}</h3>
                </div>
              
                <v-row>
                    <v-spacer></v-spacer>
                    <v-btn-toggle v-model="toggle_none">
                    <v-btn
                        text
                        outlined
                        sm
                        @click="salirModalLocalizaciones()"
                    >salir
                    </v-btn>
            
                    <v-btn
                        text
                        outlined
                        sm
                        :loading="cargarBoton"
                        v-if="rolesUsuarios.usuarioRol1 ===  permisoDesactivar.rol"
                        v-show="editedItem.estado_actual !='I'"
                        @click="modificar()"
                    >editar
                        <v-icon  color="green">edit</v-icon>
                    </v-btn>
                    <v-btn
                        text
                        outlined
                        sm
                        v-show="editedItem.estado_actual == 'A'"
                        :loading="btnDesactivar"
                        v-if="rolesUsuarios.usuarioRol1 ===  permisoDesactivar.rol"
                        @click="desactivar()"
                    >desactivar
                        <v-icon class="red--text">remove_circle_outline</v-icon>
                    </v-btn>
            
                    <v-btn
                        text
                        outlined
                        sm
                        v-show="editedItem.estado_actual == 'I'"
                        v-if="rolesUsuarios.usuarioRol1 ===  permisoDesactivar.rol"
                        @click="activar()"
                    >activar
                        <v-icon  color="#1A5276">done_outline</v-icon>
                    </v-btn>
                    </v-btn-toggle>
               
                </v-row>
             
            </v-toolbar>
            <v-divider></v-divider>
            <v-card-text>
                <v-form ref="validacion">
                    <v-row class="mt-5 font-weight-medium">
                        <span>Despacho
                            <p>{{editedItem.despacho}}</p>
                        </span> 
                    </v-row>
                    <v-row class="mt-5 font-weight-medium">
                        <span>Deposito
                            <p>{{editedItem.deposito}}</p>
                        </span> 
                        <v-col
                            cols="12"
                            sm="3"
                            >
                            <v-text-field
                                v-model="editedItem.localizacion"
                                label="localizacion"
                                color="#1A5276"
                                class="caption my-input"  
                                maxlength="200" 
                                autocomplete="off" 
                                type="text"
                                dense
                                :disabled="editedItem.estado_actual == 'I'"
                                :rules="$rules.required"
                            >
                            </v-text-field>
                        </v-col>

                        <v-col 
                            cols="12"
                            sm="3"
                        >
                        <v-autocomplete
                            v-model="editedItem.estado"
                            label="Estado de localización"
                            color="#1A5276"
                            autocomplete="off"
                            class="caption my-input"
                            dense
                            no-data-text="No hay datos disponibles"
                            :items="estadosLocalizacion"
                            item-text="descripcion"
                            item-value="estado"
                            :disabled="editedItem.estado_actual == 'I'"
                           @change="cambiarEstado(editedItem)"
                        >
                        </v-autocomplete>
                        </v-col>
                    </v-row>

                </v-form>
            
            </v-card-text>
        </v-card>

     </v-dialog>
   </v-app>
</template>
<script src="sweetalert2.all.min.js"></script>
<script>
import API from '@/api'
import {mapState} from 'vuex'
import 'sweetalert2/dist/sweetalert2.min.css';
export default {
   
    data() {
        return {
            titulo:-1,
            e1: 1,
            toggle_none: null,
            btnDesactivar:false,
            dialogOpciones:false,
            localizacionExiste:{},
            localizacionUbicacion:[],
            cargarDatos:true,
            buscar:'',
            datos:true,
            overlay:false,
            opacity:0,
            search:'',
            cargarBoton:false,
            loader:null,
            dialog:false,
            editedItem:{ 
                despacho:'',
                deposito:'',
                localizacion:'',
                id_localizacion:'',
                usuario:'',
                estado:'',
                estado_actual:'',
                id_deposito:'',
                fk_despacho:''
            },

            editedItemModificar: {
                despacho:'',
                localizacion:'',
                id_deposito:'',
                id_localizacion:'',
                usuario_modifica:''
            },
            headers: [

                {text: 'Deposito',value: 'deposito'},
                {text: 'Despacho',value: 'despacho'},
                {text: 'Localización', value: 'descripcion'},
                {text: 'Estado', value: 'estado'},
                {text: 'Acciones', value: 'actions', sortable: false},
            ],

            camposMisLocalizaciones:
            [
                {text: 'Deposito',value: 'deposito'},
                {text: 'Localización', value: 'descripcion'},
                {text: 'Estado', value: 'estado'},
                {text: 'Acciones', value: 'actions', sortable: false},
            ],
            desserts: [],
            misLocalizaciones:[],
            despachos:[],
            depositos:[],
            localizaciones:[],
            localizacionesPredeterminadas:[],
            estadosLocalizacion:
            [
                {
                    descripcion: 'Activa',
                    estado:'A'
                },

                {
                    descripcion: 'Predeterminada',
                    estado:'P'
                },

            ]
        }
    },

    mounted() {
        this.mostrarLocalizaciones();
        //this.mostrarDespachos();
    },

    loader () {
        const l = this.loader
        this[l] = !this[l]
        setTimeout(() => (this[l] = false), 2000)
        this.loader = null
    },

    computed: {
        ...mapState(['loginDatos', 'rolesUsuarios']),
        tituloFormulario () { 
            return this.titulo === -1 ? 'Listado de localizaciones' : ''
        },

        formTituloDialog(){
            return this.titulo === -1 ? 'Opciones de localizaciones' : ''
        },

        permisoDesactivar () { 
            return this.loginDatos
      },

    },

    methods: {
        mostrarLocalizaciones: function () { 
             const codigo_despacho = localStorage.getItem('codigo_despacho');
                
            if (!codigo_despacho) {
                this.$router.push({path:'/'}); 
            } 
            this.loginDatos.codigo_despacho = codigo_despacho
            this.cargarDatos = true
            API 
            .get('localizaciones_otro_despacho/' + this.loginDatos.codigo_despacho)
            .then(respuesta=>{
                this.desserts = respuesta.data.data
                this.cargarDatos = false
            })

            this.datos = true
            API 
            .get('mis_localizaciones/' + this.loginDatos.codigo_despacho)
            .then(respuesta=>{
                this.misLocalizaciones = respuesta.data.data
                this.datos = false
            })
        },

        getColor (estado) {
            if (estado == 'A') return 'green'
            else if (estado == 'P') return 'blue'
            else if (estado == 'I') return 'red'
      },


        mensajePredeterminado: function (predeterminado) { 
            Swal.fire({ 
                icon:'success',
                title:'Genial!',
                text: predeterminado,
                showConfirmButton: false,
                timer:2000
            })  
        },

        mensajeVerificarLocalizacion: function(verificar){ 
            Swal.fire({ 
                icon:'error',
                title: verificar,
                confirmButtonColor:'#B71C1C'
            })
            },

        mensajeErrorPredeterminado: function(errorPredeterminado){ 
        Swal.fire({ 
            icon:'error',
            title: errorPredeterminado,
            confirmButtonColor:'#B71C1C'
        })
        },

        mensajeErrorInactivo: function(errorInactivo){ 
        Swal.fire({ 
            icon:'error',
            title: errorInactivo,
            confirmButtonColor:'#B71C1C'
        })
        },

        mensajeErrorActivo: function(errorActivo){ 
        Swal.fire({ 
            icon:'error',
            title: errorActivo,
            confirmButtonColor:'#B71C1C'
        })
        },

        mensajeErrorModificar: function(errorModifica){ 
            Swal.fire({ 
                icon:'error',
                title: errorModifica,
                showConfirmButton:false,
                timer:2000
            })
        },

        desactivar: function () { 
            this.loader = 'btnDesactivar'
           Swal.fire({
                title: '¿Estas seguro de desactivar está localización?',
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Sí',
                cancelButtonText:'No'
            }).then((result) => {
            if (result.isConfirmed) {
                this.editedItem.usuario = this.loginDatos.fk_usuario
                API 
                .put('desactivar_localizacion', this.editedItem)
                .then(respuesta=>{ 
                    if (respuesta.data.ok) {
                        this.mostrarLocalizaciones()
                        this.dialogOpciones = false
                        this.mensajeInactivo(respuesta.data.inactivo)
                    } else if (respuesta.data.ok == false) {
                        this.mensajeErrorInactivo(respuesta.data.errorInactivo)
                    }
                })
            }
            })
        },

        mensajeInactivo: function (inactivo) { 
            Swal.fire({ 
                icon:'success',
                title:'Genial!',
                text: inactivo,
                showConfirmButton: false,
                timer:2000
            })  
        },

        activar: function () { 
           Swal.fire({
                title: '¿Estas seguro de activar esta localización?',
                icon: 'question',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Sí',
                cancelButtonText:'No'
            }).then((result) => {
            if (result.isConfirmed) {
                this.editedItem.usuario = this.loginDatos.fk_usuario
                API
                .put('activar_localizacion', this.editedItem)
                .then(respuesta=>{ 
                    if (respuesta.data.ok) {
                        this.mostrarLocalizaciones()
                        this.dialogOpciones = false
                        this.mensajeActivo(respuesta.data.activo)
                        } else if (respuesta.data.ok == false) {
                            this.mensajeErrorActivo(respuesta.data.errorActivo)
                        }
                    })
            }
            })
           
        },

        mensajeActivo: function (activo) { 
            Swal.fire({ 
                icon:'success',
                title:'Genial!',
                text: activo,
                showConfirmButton: false,
                timer:2000
            })  
        },

        modificar: function () { 
            if (this.$refs.validacion.validate()) {
                this.loader = 'cargarBoton'
                this.editedItem.usuario = this.loginDatos.fk_usuario
             
                try {
                    API 
                    .put('editar_localizacion', this.editedItem)
                    .then(respuesta=>{ 
                        if (respuesta.data.ok) {
                            this.mostrarLocalizaciones()
                            this.dialogOpciones = false
                            this.mensajeModificar(respuesta.data.modificado)
                        } else if (respuesta.data.ok == false) {
                            this.mensajeErrorModificar(respuesta.data.errorModifica) || this.mensajeExisteLocalizacion(respuesta.data.existe)
                        }
                    })
                } catch (error) {
                    if (error) {
                        Swal.fire({ 
                            icon:'error',
                            title: 'Hubo un error consulte con el administrador del sistema.',
                            showConfirmButton:false,
                            timer:2000
                        })
                    }
                }
               
            }
        },

        mensajeModificar: function (modificado) { 
            Swal.fire({ 
                icon:'success',
                title:'Genial!',
                text: modificado,
                showConfirmButton: false,
                timer:2000
            })  
        },

        mensajeExisteLocalizacion: function (existe) { 
            Swal.fire({ 
                icon:'error',
                title:existe,
                showConfirmButton: false,
                timer:2000
            })  
        },

        cancelar: function () { 
            this.dialog = false
        },

        opciones:function(item,val){
           
            this.overlay = true
            setTimeout(() => {
                this.overlay = false
                this.mostrarDialogOpciones(item,val)
            }, 
            3000
            )
          
        },

        mostrarDialogOpciones:function(item,val){
            this.editedItem.despacho        = item.despacho
            this.editedItem.deposito        = item.deposito
            this.editedItem.localizacion    = item.descripcion
            this.editedItem.id_localizacion = item.id_localizacion
            this.editedItem.estado          = item.estado,
            this.editedItem.estado_actual   = item.estado
            this.editedItem.id_deposito     = item.fk_deposito
            this.editedItem.fk_despacho     = item.fk_despacho
            this.dialogOpciones = true
            return val
        },

        salirModalLocalizaciones:function(){
            this.dialogOpciones = false
        },

        cambiarEstado:function(editedItem){
           if (editedItem.estado_actual == 'A') {
                if (editedItem.estado == 'P') {
                API
                .get('verificar_existe_localizacion_predeterminada/' + this.editedItem.fk_despacho)
                .then(respuesta=>{
                    this.localizacionesPredeterminadas = respuesta.data.data;
                    if (this.localizacionesPredeterminadas > 0) {
                        Swal.fire({ 
                            icon:'error',
                            title:'Ya existe una localización predeterminada.',
                            showConfirmButton: false,
                            timer:2000
                        })  
                        this.editedItem.estado = editedItem.estado_actual
                    }
                })
            }
           }
        }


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

  #cabeceraTitulo{
     padding: 13px;
     border-left: 15px solid#1F618D;
     
}

#titulo{
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif;
    font-size: 15px;   
}

#datosTab{
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif;  
    font-size:12px;
}
</style>