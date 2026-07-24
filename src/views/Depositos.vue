<template>
   <v-app style="background:#D5DBDB;">
       <v-container>
           <v-card  class="elevation-0 mt-5">
               <v-toolbar class="elevation-0" id="cabeceraTituloDeposito" height="70px">
                <div class="text-left">
                    <h3 id="titulo">{{formTitulo.toUpperCase()}}</h3>
                </div>
                <v-spacer></v-spacer>
                <v-btn-toggle v-model="toggle_none">
                    <v-btn
                        @click="btnCancelar()"
                    >
                    <v-icon class="red--text">close</v-icon>
                    cancelar
                    </v-btn>

                    <v-btn 
                        :disabled="btnRegistrar"
                        :loading="btnRegistros"
                        @click="registrar()"
                    >
                        <v-icon class="green--text">save</v-icon>
                    registrar
                    </v-btn>

                     <v-btn
                        :disabled="btnEditar"
                        @click="editar()"
                     >
                        <v-icon color="blue darken-4">edit</v-icon>
                    editar
                    </v-btn>

                    <v-btn>
                        <v-icon color="#1A5276">print</v-icon>
                    imprimir
                    </v-btn>
                </v-btn-toggle>
               </v-toolbar>
               <v-divider></v-divider>
               <v-card-text>
                  <v-form ref="validacion">
                      <v-row>
                        <v-col 
                            cols="12"
                            ms="12"
                        >
                        <v-autocomplete 
                            v-model="editedItem.fk_despacho"
                            :items="despachos"
                            item-text="descripcion"
                            item-value="codigo"
                            label="Despacho*"
                            class="mt-5 caption my-input"
                            color="#1A5276"
                            no-data-text="No hay datos disponibles"
                            autocomplete="off"
                            dense
                            :rules="$rules.required"
                            v-if="rolesUsuarios.usuarioRol1 === permisoDesactivar.rol"
                        >
                        </v-autocomplete>
                        </v-col>
                      </v-row>
                  </v-form>

                  <v-form ref="validarDatos">
                      <v-row>
                        <v-col
                            cols="12"
                            sm="3"
                        >
                        <v-text-field
                            v-model="editedItem.descripcion"
                            label="Deposito*"
                            dense
                            color="#1A5276"
                            class="caption my-input mt-5"
                            autocomplete="off"
                            :rules="$rules.required"
                        >
                        </v-text-field>
                        </v-col>

                        <v-col
                            cols="12"
                            sm="3"
                        >
                        <v-autocomplete
                            v-model="editedItem.tipo_deposito"
                            autocomplete="off"
                            :items="tipoDepositos"
                            item-text="descripcion"
                            item-value="id_tipo_deposito"
                            label="Tipo de deposito*"
                            class="caption my-input"
                            color="#1A5276"
                            no-data-text="No hay datos disponibles"
                            :rules="$rules.required"
                            clearable
                        >
                        </v-autocomplete>
                        </v-col>
                      </v-row>
                  </v-form>

                <v-tabs>
                    <v-tab  v-if="rolesUsuarios.usuarioRol1 ===  permisoDesactivar.rol">
                       DEPOSITOS DE OTRO DESPACHO
                    </v-tab>

                    <v-tab>
                       MIS DEPOSITOS
                    </v-tab>
                    <v-tab-item>
                        <v-toolbar class="elevation-0 mt-5">
                        <v-spacer></v-spacer>
                            <v-col
                                cols="12"
                                sm="3"
                            >
                                <v-text-field
                                    v-model="search"
                                    color="#1A5276"
                                    label="Buscar por despacho y deposito"
                                    append-icon="mdi-magnify"
                                    autocomplete="off"
                                    clearable
                                    class="caption"
                                    dense
                                    placeholder="Buscar por despacho y deposito"
                                >
                                </v-text-field>
                            </v-col>
                        </v-toolbar>

                        <v-data-table
                            :headers="headers"
                            :items = "desserts"
                            class="elevation-0 mt-5"
                            :items-per-page="5"
                            no-data-text="No hay depositos para mostrar"
                            :footer-props="{itemsPerPageText: 'Depositos por páginas'}"
                            :loading="datos"
                            loading-text="Cargando depositos por favor espere..."
                            :search="search"
                            no-results-text="No se encontro ningun resultado"
                        >
                        <template v-slot:[`item.actions`]="{item}">
                            <v-tooltip top>
                                <template v-slot:activator="{on, attrs}">
                                <v-btn
                                    class="elevation-0"
                                    small
                                    text
                                    fab
                                    color="#1A5276"
                                    v-on="on"
                                    v-bind="attrs"
                                    v-if="rolesUsuarios.usuarioRol1 === permisoDesactivar.rol"
                                    @click="editarDeposito(item)"
                                >
                                <v-icon> edit</v-icon>
                                </v-btn>
                                <v-overlay :value="overlay" :opacity="opacity">
                                    <v-progress-circular 
                                        indeterminate  
                                        size="200"
                                        color="#1A5276"
                                        width="15"
                                    >
                                    </v-progress-circular>
                                </v-overlay>
                                </template>
                                <span>Elegir al editar</span>
                            </v-tooltip>

                            <v-tooltip top>
                                <template v-slot:activator="{on, attrs}">
                                <v-btn
                                    class="elevation-0 mx-3"
                                    small
                                    text
                                    fab
                                    color="green"
                                    v-on="on"
                                    v-bind="attrs"
                                    v-if="rolesUsuarios.usuarioRol1 === permisoDesactivar.rol"
                                    @click="addLocalizacion(item)"
                                >
                                <v-icon>add</v-icon>
                                </v-btn>
                                <v-overlay :value="overlay" :opacity="opacity">
                                    <v-progress-circular 
                                        indeterminate  
                                        size="200"
                                        color="#1A5276"
                                        width="15"
                                    >
                                    </v-progress-circular>
                                </v-overlay>
                                </template>
                                <span>Agregar localización</span>
                            </v-tooltip>

                            
                        </template>
                        
                        

                        </v-data-table>
                    </v-tab-item>

                    <v-tab-item>
                        <v-toolbar class="elevation-0 mt-5">
                        <v-spacer></v-spacer>
                            <v-col
                                cols="12"
                                sm="3"
                            >
                                <v-text-field
                                    v-model="busqueda"
                                    color="#1A5276"
                                    label="Buscar por despacho y deposito"
                                    append-icon="mdi-magnify"
                                    autocomplete="off"
                                    clearable
                                    class="caption"
                                    dense
                                    placeholder="Buscar por despacho y deposito"
                                >
                                </v-text-field>
                            </v-col>
                        </v-toolbar>

                        <v-data-table
                            :headers="mis_depositos"
                            :items = "MisDepositos"
                            class="elevation-0 mt-5"
                            :items-per-page="5"
                            no-data-text="No hay depositos para mostrar"
                            :footer-props="{itemsPerPageText: 'Depositos por páginas'}"
                            :loading="datosMisDepositos"
                            loading-text="Cargando depositos por favor espere..."
                            :search="busqueda"
                            no-results-text="No se encontro ningun resultado"
                        >
                        <template v-slot:[`item.actions`]="{item}">
                            <v-tooltip top>
                                <template v-slot:activator="{on, attrs}">
                                <v-btn
                                    class="elevation-0"
                                    small
                                    text
                                    fab
                                    color="#1A5276"
                                    v-on="on"
                                    v-bind="attrs"
                                    v-if="rolesUsuarios.usuarioRol1 === permisoDesactivar.rol"
                                    @click="editarDeposito(item)"
                                >
                                <v-icon> edit</v-icon>
                                </v-btn>
                                <v-overlay :value="overlay" :opacity="opacity">
                                    <v-progress-circular 
                                        indeterminate  
                                        size="200"
                                        color="#1A5276"
                                        width="15"
                                    >
                                    </v-progress-circular>
                                </v-overlay>
                                </template>
                                <span>Elegir al editar</span>
                            </v-tooltip>

                            <v-tooltip top>
                                <template v-slot:activator="{on, attrs}">
                                <v-btn
                                    class="elevation-0 mx-3"
                                    small
                                    text
                                    fab
                                    color="green"
                                    v-on="on"
                                    v-bind="attrs"
                                    v-if="rolesUsuarios.usuarioRol1 === permisoDesactivar.rol"
                                    @click="addLocalizacion(item)"
                                >
                                <v-icon>add</v-icon>
                                </v-btn>
                                <v-overlay :value="overlay" :opacity="opacity">
                                    <v-progress-circular 
                                        indeterminate  
                                        size="200"
                                        color="#1A5276"
                                        width="15"
                                    >
                                    </v-progress-circular>
                                </v-overlay>
                                </template>
                                <span>Agregar localización</span>
                            </v-tooltip>
                        </template>
                        </v-data-table>
                    </v-tab-item>
                </v-tabs>
               </v-card-text>
           </v-card>
       </v-container>

       <v-dialog 
            v-model="dialog"
            transition="fab-transition"
            max-width="1200px"
            persistent
       >
        <v-card>
            <v-toolbar class="elevation-0">
                <div class="text-left">
                    <h3 id="titulo">{{formTituloDialog.toUpperCase()}}</h3>
                </div>
                <v-spacer></v-spacer>
                <v-btn
                    text
                    outlined
                    sm
                    @click="cerrarModal()"
                >
                    cerrar
                </v-btn>
            </v-toolbar>
          
            <v-divider></v-divider>
            <v-card-text>
                <v-container>
                    <v-form ref="validarLocalizacion">
                        <span class="font-weight-medium mt-5">{{datosLocalizaciones.despacho}}</span>
                        <v-row class="mt-3">
                            <v-btn
                                text
                                color="#1A5276"
                                :disabled="btnAddLocalizacion"
                                @click="agregarMasLocalizacion()"
                            ><v-icon>add</v-icon>
                                agregar localización
                            </v-btn>
                        </v-row>
                    
                        <div 
                            v-for="(localizacion, index) in datosLocalizaciones.localizaciones" :key="index + localizacion"
                        >
                        <v-toolbar class="mt-2 elevation-0">
                            <h3 class="red--black">#{{localizacion.no_item}}</h3>
                        </v-toolbar>
                            <v-row>
                                <v-col 
                                    cols="12"
                                    sm="6"
                                    md="12"
                                >
                                <v-text-field
                                    v-model="localizacion.descripcion"
                                    label="Localización"
                                    color="#1A5276"
                                    clearable
                                    dense
                                    maxlength="200"
                                    class="caption my-input"
                                    autocomplete="off"
                                    :rules="$rules.required"
                                    @input="verificarLocalizacion(localizacion,index)"
                                >
                                </v-text-field>
                                </v-col>

                                <v-alert
                                    type="error"
                                    color="red"
                                    icon="$error"
                                    v-if="localizacion.alert"
                                >
                                Ya existe la localización <strong>{{localizacion.descripcion}} en la lista.</strong>

                                </v-alert>
                            </v-row>

                            <v-row v-if="index">
                                <v-btn
                                    text
                                    color="red"
                                    @click="eliminarLocalizacion(index)"
                                ><v-icon>delete_forever</v-icon>
                                    eliminar
                                </v-btn>

                            </v-row>

                        </div>
                    </v-form>
                </v-container>
            </v-card-text>
            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn
                    color="#1A5276"
                    class="elevation-0 white--text"
                    :loading="btnRegistrarLocalizacion"
                    :disabled="btnLocalizacion"
                    @click="registrarLocalizacion()"
                >
                    registrar
                </v-btn>
            </v-card-actions>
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
    name: 'SiFrontendDepositos',

    data() {
        return {
            titulo:-1,
            formulario:1,
            toggle_none: null,
            btnAddLocalizacion:false,
            dialog:false,
            btnRegistrarLocalizacion:false,
            btnLocalizacion:false,
            btnRegistros:false,
            editedIndex:-1,
            search:'',
            busqueda:'',
            datos:false,
            datosMisDepositos:false,
            loader:null,
            opacity:0,
            overlay:false,
            btnEditar:true,
            btnRegistrar:false,
            cargarBtnDialog:false,
            editedItem:{
                fk_despacho:'',
                descripcion:'',
                tipo_deposito:'',
                usuario:''
            },

            datosLocalizaciones:{
                usuario:'',
                fk_despacho:'',
                fk_deposito:'',
                localizaciones:[
                    {
                        no_item: 1,
                        descripcion:'',
                        alert:false
                    }
                ]
            },
            despachos:[],
            desserts: [],
            MisDepositos:[],
            tipoDepositos:[
                {
                    descripcion:'Inventario',
                    id_tipo_deposito:'INV'
                },

                {
                    descripcion:'Descarte',
                    id_tipo_deposito:'DES'
                },

                {
                    descripcion:'Despacho',
                    id_tipo_deposito:'DEP'
                }
            ],

             headers: 
            [
                {text:'Despacho', value: 'despacho',sortable: false,  align: 'start',},
                {text:'Deposito', value:'descripcion',},
                {text:'Tipo de deposito', value:'tipo_deposito',},
                {text: 'Acciones', value: 'actions', sortable: false},
            ],

             mis_depositos: 
            [
                {text:'Deposito', value:'descripcion',},
                {text:'Tipo de deposito', value:'tipo_deposito',},
                {text: 'Acciones', value: 'actions', sortable: false},
            ],
          
        };
    },

    watch: {

        loader () {
            const l = this.loader
            this[l] = !this[l]

            setTimeout(() => (this[l] = false), 1000)
            this.loader = null
        },
        
    },

    computed: {
        ...mapState(['loginDatos','rolesUsuarios']),
        formTitulo () 
        { 
            return this.titulo === -1 ? 'formulario de crear depositos' : ''
        },

        formTituloDialog()
        {
             return this.titulo === -1 ? 'formulario de Registrar localización' : ''
        },

        permisoDesactivar()
        {
            return this.loginDatos
        },

        contarArrayLocalizaciones()
        {
            return this.datosLocalizaciones.localizaciones.length
        }
    },

    mounted() {
        this.mostrarDespachos()
    },

    methods: {
        mostrarDespachos: function () { 
            const codigo_despacho = localStorage.getItem('codigo_despacho');
                
            if (!codigo_despacho) {
                this.$router.push({path:'/'}); 
            } 
            this.loginDatos.codigo_despacho = codigo_despacho
            this.editedItem.fk_despacho = this.loginDatos.codigo_despacho
             API 
            .get('despacho')
            .then(respuesta=>this.despachos = respuesta.data.data)

            this.datos = true
            API 
            .get('depositos_otro_despacho/' + this.loginDatos.codigo_despacho)
            .then(respuesta=> { 
                this.desserts = respuesta.data.data
                this.datos = false
            })

            this.datosMisDepositos = true
            API 
            .get('mis_depositos/' + this.loginDatos.codigo_despacho)
            .then(respuesta=> { 
                this.MisDepositos = respuesta.data.data
                this.datosMisDepositos = false
            })
            this.btnEditar = true
            this.btnRegistrar = false
        },

        mostrarLocalizacion:function(val,item){
            this.datosLocalizaciones.despacho    = item.despacho
            this.datosLocalizaciones.fk_deposito = item.id_deposito
            this.datosLocalizaciones.fk_despacho = item.fk_despacho
            this.btnEditar    = true
            this.dialog       = true
            this.btnRegistrar = true
            this.resetValidationDatos()
            return val
        },

        mostrarDatosEditar:function(val,item){
            this.editedIndex = this.desserts.indexOf(item)
            this.editedItem = Object.assign({}, item)
            this.btnEditar = false
            this.btnRegistrar = true
            return val
        },

        resetValidation () {
            this.$refs.validacion.resetValidation()
            this.$refs.validacion.reset()
        },

        resetValidationDatos () {
            this.$refs.validarDatos.resetValidation()
            this.$refs.validarDatos.reset()
        },

        resetLocalizacionDatos () {
            this.$refs.validarLocalizacion.resetValidation()
            this.$refs.validarLocalizacion.reset()
            this.btnLocalizacion = false
            this.btnAddLocalizacion = false
            this.btnRegistrar = false
        },

        verificarLocalizacion(localizacion,index) { 
            let { localizaciones } = this.datosLocalizaciones
            let cant = localizaciones.filter(data =>data.descripcion === localizacion.descripcion)
            if (cant.length === 1) {
               this.datosLocalizaciones.localizaciones[index].alert = false
               this.btnLocalizacion = false
               this.btnAddLocalizacion = false
            } else if (cant.length > 1) {
               this.datosLocalizaciones.localizaciones[index].alert = true
               this.btnLocalizacion = true
               this.btnAddLocalizacion = true
            }
        },

        //Botones de acción

         registrar:function(){
            if (this.$refs.validacion.validate() && this.$refs.validarDatos.validate()) {
                console.log(this.editedItem);
                this.loader = 'btnRegistros'
                this.editedItem.usuario = this.loginDatos.fk_usuario

                try {
                    API
                    .post('depositos', this.editedItem)
                    .then(respuesta => { 
                        if (respuesta.data.ok) {
                            this.resetValidationDatos()
                            this.mensajeRegistroDeposito(respuesta.data.aprobado)
                            this.mostrarDespachos()
                           
                        } else if (respuesta.data.ok == false) {
                            this.mensajeErrorRegistroDeposito(respuesta.data.error) || this.mensajeErrorVerificaDeposito(respuesta.data.verifiqueRegistro)
                        }
                    })
                    } catch (error) {
                        Swal.fire
                        ( 
                            { 
                                icon: 'error',
                                title: 'Hubo un error con el registro, consulte con el Administrador del sistema',
                                showConfirmButton: false,
                                timer:2000
                            }
                        )  
                    }
            }
        },

        editarDeposito: function(item,val) { 
                   if (item.tipo_deposito == 'INV') {
                    API
                    .post('verificar_si_tiene_stock_por_deposito/' + item.id_deposito)
                    .then(respuesta=>{
                        if (respuesta.data.ok) {
                           this.mensajeErrorEditarDeposito(respuesta.data.mensaje)
                        } else if (respuesta.data.ok == false) {
                             Swal.fire({
                                title: respuesta.data.preguntar,
                                icon: 'warning',
                                showCancelButton: true,
                                confirmButtonColor: '#3085d6',
                                cancelButtonColor: '#d33',
                                confirmButtonText: 'Sí',
                                cancelButtonText:'No'
                            }).then((result) => {
                                if (result.isConfirmed) {
                                    this.overlay = true
                                    setTimeout(() => {
                                        this.overlay = false
                                        this.mostrarDatosEditar(val,item)
                                        }, 
                                        3000
                                    )
                                    }
                            })
                        }
                    })
                   }
        },

        editar:function(){
            try {
               API
               .put('editar_deposito', this.editedItem)
               .then(respuesta=>{
                   if (respuesta.data.ok) {
                       this.mensajeEditarDeposito(respuesta.data.aprobadoEditar)
                       this.mostrarDespachos()
                   } else if (respuesta.data.ok == false) {
                       this.mensajeErrorEditarDeposito(respuesta.data.mensajeError)
                   }
               })
            } catch (error) {
                Swal.fire
                ( 
                    { 
                        icon: 'error',
                        title: 'Hubo un error con el registro, consulte con el Administrador del sistema',
                        showConfirmButton: false,
                        timer:2000
                    }
                )  
            }

        },

        addLocalizacion:function(item,val){
            this.overlay = true
            setTimeout(() => {
                this.overlay = false
                this.mostrarLocalizacion(val,item)
                }, 
                3000
            ) 
        },


        btnCancelar:function(){
            this.btnEditar = true
            this.btnRegistrar = false
            this.resetValidationDatos()
        },

        registrarLocalizacion:function(){
            if (this.$refs.validarLocalizacion.validate()) {
                this.loader = 'btnRegistrarLocalizacion'
                this.datosLocalizaciones.usuario = this.loginDatos.fk_usuario
                try {
                    API 
                    .post('localizaciones', this.datosLocalizaciones)
                    .then(respuesta=>{
                        if (respuesta.data.ok) {
                           this.mensajeRegistroLocalizacion(respuesta.data.aprobado) 
                           this.resetLocalizacionDatos()
                           this.btnRegistrar = false
                           this.dialog = false
                        } else if (respuesta.data.ok == false) {
                         this.mensajeErrorLocalizacion(respuesta.data.errorLocalizacion) || this.mensajeValidarLocalizacion(respuesta.data.existeLocalizacion) 
                        }
                    })
                } catch (error) {
                    Swal.fire
                    ( 
                        { 
                            icon: 'error',
                            title: 'Hubo un error con el registro, consulte con el Administrador del sistema',
                            showConfirmButton: false,
                            timer:2000
                        }
                    )  
                }
            }
        },

        cerrarModal:function(){
            this.dialog = false
            this.resetLocalizacionDatos();
            this.datosLocalizaciones.localizaciones.length = 1
        },

        agregarMasLocalizacion:function(){
            this.datosLocalizaciones.localizaciones.push({
                no_item: this.contarArrayLocalizaciones + 1,
                descripcion:''
            })
        },

        eliminarLocalizacion:function(index){
            if (this.datosLocalizaciones.localizaciones.length > 1) {
                if (this.datosLocalizaciones.localizaciones[index].alert == true) {
                    this.btnLocalizacion = false
                    this.btnAddLocalizacion = false
                    this.datosLocalizaciones.localizaciones.splice(index,1)
                    this.updateEliminar()
                } else {
                    this.btnLocalizacion = false
                    this.btnAddLocalizacion = false
                    this.datosLocalizaciones.localizaciones.splice(index,1)
                    this.updateEliminar()
                }
            }
        },

        updateEliminar:function(){
            this.datosLocalizaciones.localizaciones.forEach((data,i) => {
                data.no_item = i + 1
            })
        },

        //Mensajes de alertas
        mensajeRegistroDeposito: function (aprobado) { 
            Swal.fire( { 
                icon: 'success',
                title: 'Genial',
                text:  aprobado,
                showConfirmButton: false,
                timer:2000
            }
            
            )  
        },

        mensajeRegistroLocalizacion: function(aprobado){ 
            Swal.fire({ 
                icon:'success',
                title:'Genial!',
                text: aprobado,
                showConfirmButton: false,
                timer:2000
            })
        },

        mensajeEditarDeposito: function (aprobadoEditar) { 
            Swal.fire( { 
                icon: 'success',
                title: 'Genial',
                text:  aprobadoEditar,
                showConfirmButton: false,
                timer:2000
            }
            
            )  
        },

        mensajeErrorRegistroDeposito: function (error) { 
            Swal.fire( { 
                icon: 'error',
                title: error,
                showConfirmButton: false,
                timer:2000
            }
            
            )  
        },

        mensajeErrorEditarDeposito: function (mensajeError) { 
            Swal.fire( { 
                icon: 'error',
                title: mensajeError,
                showConfirmButton: false,
                timer:2000
            }
            
            )  
        },

         mensajeErrorVerificaDeposito: function (verifiqueRegistro) { 
            Swal.fire( { 
                icon: 'error',
                title: verifiqueRegistro,
                showConfirmButton: false,
                timer:2000
            }
            
            )  
        },

        mensajeErrorEditarDeposito: function (mensaje) { 
            Swal.fire( { 
                icon: 'error',
                title: mensaje,
                showConfirmButton: false,
                timer:2000
            }
            
            )  
        },

        mensajeErrorLocalizacion: function (errorLocalizacion) { 
            Swal.fire( { 
                icon: 'error',
                title: errorLocalizacion,
                showConfirmButton: false,
                timer:2000
            }
            
            )  
        },

        mensajeValidarLocalizacion: function(existeLocalizacion){ 
            Swal.fire({ 
                icon:'error',
                title: existeLocalizacion,
                showConfirmButton:false,
                timer:2000
            })
        },




    },
};
</script>

<style>
#cabeceraTituloDeposito{
     padding: 13px;
     border-left: 15px solid#1F618D;
}

#titulo{
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif;
    font-size: 15px;   
}

.my-input input{
  text-transform: uppercase;
}

#campoObligarorio{
    font-family: "Trebuchet MS", Helvetica, sans-serif;  
    font-size: 15px;
    color: black; 
}
</style>