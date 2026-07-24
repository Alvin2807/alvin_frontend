<template>
   <v-app>
    <v-container>
        <v-card class="elevation-0">
            <v-toolbar class="elevation-0" id="cabecera">
                <div>
                    <h3 id="titulo">{{formTitulo.toUpperCase()}}</h3>
                </div>
                <v-spacer></v-spacer>
            <v-btn
                class="elavation-0"
                outlined
                small
                text
                dark
                color="red"
                @click="salir()"
            >
            <v-icon dark>close</v-icon>
            </v-btn>
            </v-toolbar>
            <v-card-text>
                <v-toolbar class="elevation-0">
                    <v-btn
                         color="#1A5276" 
                         outlined 
                         text
                         class="elevation-0" 
                         @click="crear()"
                    >
                     <v-icon>create</v-icon>
                    crear provedor
                    </v-btn>
                    <v-spacer></v-spacer>
                    <v-col
                    cols="3"
                    sm="4"
                    >
                <v-text-field
                    v-model="search"
                    label="Buscar por código y nombre"
                    single-line
                    dense
                    hide-details
                    clearable
                    class="caption"
                    color="#1A5276"  
                    placeholder="Buscar por código y nombre"
                    append-icon="mdi-magnify"
                    >
                    </v-text-field>
                    </v-col>
                </v-toolbar>
                <v-data-table
                    :headers="headers"
                    :items="desserts"
                    class="elevation-0 mt-5"
                    :items-per-page="10"
                    :search="search"
                    no-data-text="No se encontro ningún proveedor para mostrar"
                    :footer-props="{itemsPerPageText: 'Proveedores por páginas'}"
                    :loading="datos"
                    loading-text="Cargando Por favor espere..."
                    no-results-text="No se econtro ningún resultado"
                >
                    <template v-slot:[`item.estado`]="{ item }">
                        <v-tooltip top>
                            <template v-slot:activator="{on, attrs}">
                                <v-chip
                                    :color="getColor(item.estado)"
                                    dark
                                    v-on="on"
                                    v-bind="attrs"
                                >
                                {{ item.estado }}
                                </v-chip>
                            </template>
                            <span v-if="item.estado == 'A'">Activo</span>
                            <span v-else-if="item.estado == 'I'">Inactivo</span>
                        </v-tooltip>
                    </template>
                    <template v-slot:[`item.actions`]="{ item }">
                       <v-tooltip top v-if="item.estado == 'A'">
                        <template v-slot:activator="{on,attrs}">
                            <v-btn
                                small
                                text
                                fab
                                v-on="on"
                                v-bind="attrs"
                                color="#1A5276"
                                v-if="rolesUsuarios.usuarioRol1 ===  permisoDesactivar.rol"
                                @click="editar(item)"
                            >
                            <v-icon>edit</v-icon>
                            </v-btn>
                        </template>
                        <span>Editar</span>
                       </v-tooltip>

                       <v-tooltip top v-if="item.estado !== 'I'">
                           <template v-slot:activator="{on,attrs}">
                            <v-btn
                                small
                                text
                                fab
                                v-on="on"
                                v-bind="attrs"
                                color="#1A5276"
                                v-if="rolesUsuarios.usuarioRol1 ===  permisoDesactivar.rol"
                                @click="desactivar(item)"
                            >
                            <v-icon color="red">not_interested</v-icon>
                            </v-btn> 
                           </template>
                           <span>Desactivar</span>
                       </v-tooltip>

                       <v-tooltip top v-if="item.estado == 'I'">
                           <template v-slot:activator="{on,attrs}">
                            <v-btn
                                small
                                text
                                fab
                                v-on="on"
                                v-bind="attrs"
                                color="#1A5276"
                                v-if="rolesUsuarios.usuarioRol1 ===  permisoDesactivar.rol"
                                @click="activar(item)"
                            >
                            <v-icon color="#1A5276">check</v-icon>
                            </v-btn>
                           </template>
                           <span>Activar</span>
                       </v-tooltip>
                    </template>
                </v-data-table>

            </v-card-text>
        </v-card>
    </v-container>
    <v-overlay 
        :value="overlay" 
        :opacity="opacity">
    <v-progress-circular
        indeterminate  
        size="200"
        color="#1A5276"
        width="15"
    >
    </v-progress-circular>
    </v-overlay>
    <v-dialog 
        v-model="dialogCrear"
        transition="fab-transition"
        max-width="1200px"
        persistent
    >
    <CrearProveedores :tipo="2"  @cerrarModalProveedor ='cerrarModalProveedor()' @mostrarProveedores='mostrarProveedores()'></CrearProveedores>
    
    </v-dialog>
    <v-dialog
        v-model="dialog"
        transition="fab-transition"
        max-width="1200px"
        persistent
    >
    <v-card class="elevation-0">
        <v-toolbar class="elevation-0" id="cabeceraModal">
            <div class="text-left">
                <h3 id="titulo">EDITAR PROVEEDOR</h3>
            </div>
            <v-spacer></v-spacer>
            <v-btn
                text
                sm
                fab
                @click="cerrarModalEditar()"
            >
            X
            </v-btn>
        </v-toolbar>
        <v-card-text>
            <v-form ref="validacion" :disabled="editedItem.estado == 'I'">
                <v-row class="mt-3">
                    <v-col
                        cols="12"
                        sm="2"
                    >
                        <v-text-field
                            v-model="editedItem.codigo_proveedor"
                            type="text"
                            color="#1A5276"
                            maxlength="25"
                            label="Código proveedor*"
                            class="caption my-input"
                            dense
                            autocomplete="off"
                            :rules="$rules.required"
                        >
                        </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="10"
                    >
                        <v-text-field
                            v-model="editedItem.nombre"
                            type="text"
                            color="#1A5276"
                            maxlength="100"
                            label="Nombre del proveedor*"
                            class="caption my-input"
                            dense
                            autocomplete="off"
                            :rules="$rules.required"
                        >
                        </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="2"
                    >
                        <v-text-field
                            v-model="editedItem.telefono1"
                            type="text"
                            color="#1A5276"
                            maxlength="15"
                            label="Teléfono 1"
                            class="caption my-input"
                            dense
                            autocomplete="off"
                        >
                        </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="2"
                    >
                        <v-text-field
                            v-model="editedItem.telefono2"
                            type="text"
                            color="#1A5276"
                            maxlength="15"
                            label="Teléfono 2"
                            class="caption my-input"
                            dense
                            autocomplete="off"
                        >
                        </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="2"
                    >
                        <v-text-field
                            v-model="editedItem.celular"
                            type="text"
                            color="#1A5276"
                            maxlength="15"
                            label="Celular"
                            class="caption my-input"
                            dense
                            autocomplete="off"
                        >
                        </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="2"
                    >
                        <v-text-field
                            v-model="editedItem.fax"
                            type="text"
                            color="#1A5276"
                            maxlength="15"
                            label="Fax"
                            class="caption my-input"
                            dense
                            autocomplete="off"
                        >
                        </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="4"
                    >
                        <v-text-field
                            v-model="editedItem.contacto"
                            type="text"
                            color="#1A5276"
                            maxlength="50"
                            label="Nombre de contacto"
                            class="caption my-input"
                            dense
                            autocomplete="off"
                        >
                        </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="3"
                    >
                        <v-text-field
                            v-model="editedItem.ruc"
                            type="text"
                            color="#1A5276"
                            maxlength="30"
                            label="N° de Ruc/cédula"
                            class="caption my-input"
                            dense
                            autocomplete="off"

                        >
                        </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="2"
                    >
                        <v-text-field
                            v-model="editedItem.dv"
                            type="text"
                            color="#1A5276"
                            maxlength="2"
                            label="DV"
                            class="caption my-input"
                            dense
                            autocomplete="off"
                        >
                        </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="3"
                    >
                        <v-text-field
                            v-model="editedItem.apartado"
                            type="text"
                            color="#1A5276"
                            maxlength="15"
                            label="Apartado postal"
                            class="caption my-input"
                            dense
                            autocomplete="off"
                        >
                        </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="4"
                    >
                        <v-text-field
                            v-model="editedItem.email"
                            type="text"
                            color="#1A5276"
                            maxlength="80"
                            label="Correo electronico"
                            class="caption correo"
                            dense
                            autocomplete="off"
                            :rules="editedItem.email !== null && editedItem.email !== '' ? reglaEmail: []"
                        >
                        </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="6"
                    >
                        <v-text-field
                            v-model="editedItem.pagina_web"
                            type="text"
                            color="#1A5276"
                            maxlength="80"
                            label="Página web"
                            class="caption web"
                            dense
                            autocomplete="off"
                        >
                        </v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="6"
                    >
                        <v-text-field
                            v-model="editedItem.direccion"
                            type="text"
                            color="#1A5276"
                            maxlength="100"
                            label="Dirección"
                            class="caption my-input"
                            dense
                            autocomplete="off"
                        >
                        </v-text-field>
                    </v-col>
                </v-row>
            </v-form>
        </v-card-text>
        <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn
                color="red"
                class="elevation-0 white--text"
                @click="limpiar()"
            >
                limpiar
            </v-btn>
            <v-btn
                color="#1A5276"
                class="elevation-0 white--text"
                :loading="btnGuardarDatos"
                @click="guardar()"
            >
                guardar
            </v-btn>
        </v-card-actions>
    </v-card>
    </v-dialog>
   </v-app>
</template>
<script src="sweetalert2.all.min.js"></script>
<script>
import {mapState} from 'vuex'
import API from '@/api'
import CrearProveedores from '../components/CrearProveedores'
import 'sweetalert2/dist/sweetalert2.min.css';
export default {
    name: 'SiFrontendProveedores',
    components: {
        CrearProveedores
    },

    data() {
        return {
            titulo: -1,
            editedIndex: -1,
            datos:true,
            btnGuardarDatos:false,
            loader:null,
            search:'',
            opacity:0,
            overlay:false,
            dialogCrear:false,
            dialog:false,
            verificarProveedorCompra:{},
            verificarProveedorDesactivar:{},
            headers: 
            [
                {text: 'Código', sortable: false, value: 'codigo_proveedor'},
                {text: 'Nombre', sortable: false, value: 'nombre'},
                {text: 'Teléfono', sortable: false, value: 'telefono1', filterable:false},
                {text: 'Celular', sortable: false, value: 'celular', filterable:false},
                {text: 'Estado', sortable: false, value: 'estado', filterable:false},
                {text: 'Correo', sortable: false, value: 'email', filterable:false},
                {text: 'Acciones', value: 'actions', sortable: false},
    
            ],
            desserts:[],

            reglaEmail: 
            [
                v => /.+@.+\..+/.test(v) || 'El correo electronico es inválido',
            ],
            reglasLetras:
            [    v => !!v || 'Campo obligatorio',
                 v => /^([a-zA-Z])*$/.test(v) || 'El campo sebe ser solo letras',
            ],

            editedItem:{
                codigo_proveedor: '',
                nombre:'',
                email:'',
                telefono1:'',
                telefono2:'',
                celular:'',
                fax:'',
                contacto:'',
                ruc:'',
                dv:'',
                apartado:'',
            },
        };
    },

    computed: {
        ...mapState(['loginDatos','rolesUsuarios']),
        formTitulo () {
            return this.titulo === -1 ? 'proveedores' : ''
        },

        permisoDesactivar () { 
            return this.loginDatos  
        },
    },

    mounted() {
        this.informacion()
    },

    watch: {
        loader () {
        const l = this.loader
        this[l] = !this[l]
        setTimeout(() => (this[l] = false), 1000)
        this.loader = null
        },
    },

    methods: {
        informacion:function() {
            const codigo_despacho = localStorage.getItem('codigo_despacho');
            if (!codigo_despacho) {
            this.$router.push({path:'/'})
            } 
            this.loginDatos.codigo_despacho = codigo_despacho
            this.mostrarProveedores()
        },

        async mostrarProveedores () {
            this.datos = true
            const respuesta = await API.get('proveedores')
            this.desserts = respuesta.data.data
            this.datos = false
            return;
        },

        salir:function(){
            this.overlay = true
            setTimeout(() => {
                this.overlay = false
                this.$router.push({path:'/inicio'});
            }, 
                3000
            )
        },

       editar:function(item){
           API
           .post('verificar_si_existe_proveedor_en_compra/' + item.id_proveedor)
           .then(respuesta=>{
               this.verificarProveedorCompra = respuesta.data.error
               if (this.verificarProveedorCompra) {
                   Swal.fire({
                    icon: 'error',
                    title: respuesta.data.error,
                    showConfirmButton: false,
                    timer: 1500
                    })
               } else {
                this.overlay = true
                setTimeout(() => {
                    this.overlay = false
                    this.editedIndex = this.desserts.indexOf(item)
                    this.editedItem = Object.assign({}, item)
                    this.dialog  = true
                   
            }, 
                3000
            )
               }
           })

            
        },

        desactivar:function(item){
           API
           .post('verificar_porveedor_para_desactivar/' + item.id_proveedor)
           .then(respuesta=>{
               this.verificarProveedorDesactivar = respuesta.data.error
               if (this.verificarProveedorDesactivar) {
                   Swal.fire({
                    icon: 'error',
                    title: respuesta.data.error,
                    showConfirmButton: false,
                    timer: 1500
                    })
               } else {
                this.overlay = true
                setTimeout(() => {
                    this.overlay = false
                    this.editedIndex = this.desserts.indexOf(item)
                    this.editedItem = Object.assign({}, item)
                    Swal.fire({
                        title: '¿Estas seguro de desactivar el proveedor ' + item.nombre + ' ?',
                        icon: 'warning',
                        showCancelButton: true,
                        confirmButtonColor: '#3085d6',
                        cancelButtonColor: '#d33',
                        confirmButtonText: 'Sí',
                        cancelButtonText:'No'
                    }).then((result) => {
                    if (result.isConfirmed) {
                       try {
                            
                            API
                            .put('desactivar_proveedor', {
                                id_proveedor: item.id_proveedor,
                                usuario: this.loginDatos.fk_usuario
                            })
                            .then(respuesta=>{
                                if (respuesta.data.ok) {
                                    this.mensajeDesactivar(respuesta.data.mensajeDesactivar)
                                    this.mostrarProveedores()
                                } else if (respuesta.data.ok == false) {
                                    this.mensajeErrorDesactivar(respuesta.data.mensajeErrorDesactivar)
                                }
                            })
                       } catch (error) {
                           if (error) {
                                Swal.fire( 
                                    { 
                                        icon:'error',
                                        title:'Hubo un error consulte con el administrador del sistema',
                                        showConfirmButton: false,
                                        timer: 1500
                                    }
                                )
                           }
                       }
                        
                    }
                    })
                }, 
                3000
            )
               }
           })

            
        },

        activar:function(item){
            this.overlay = true
            setTimeout(() => {
                this.overlay = false
                Swal.fire({
                    title: '¿Estas seguro de activar este proveedor ' + item.nombre + ' ?',
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#3085d6',
                    cancelButtonColor: '#d33',
                    confirmButtonText: 'Sí',
                    cancelButtonText:'No'
                }).then((result) => {
                if (result.isConfirmed) {
                  API.put('activar_proveedor',{
                      id_proveedor: item.id_proveedor,
                      usuario: this.loginDatos.fk_usuario
                  })
                  .then(respuesta=>{
                      if (respuesta.data.ok) {
                          this.mostrarProveedores()
                          this.mensajeExistosoActivar(respuesta.data.mensajeActivar)
                      } else if (respuesta.data.ok == false) {
                          this.mensajeErrorActivar(respuesta.data.errorActivar) || this.mensajeErrorActivo(respuesta.data.errorActivo)
                      }
                  })
                }
                })
            }, 
                3000
            )  
               
        },
           

        getColor (estado) {
          
            if (estado === 'A') return 'green'
            else if (estado === 'I')  return 'red'
        },

        crear: function(){
            this.overlay = true
            setTimeout(() => {
                this.overlay = false
                this.dialogCrear = true
            }, 
                3000
            )
        },

        guardar:function(){
          if (this.$refs.validacion.validate()) {
              this.loader = 'btnGuardarDatos'
              this.editedItem.usuario = this.loginDatos.fk_usuario
              API
              .put('editar_proveedor', this.editedItem)
              .then(respuesta=>{
                  if (respuesta.data.ok) {
                      this.mensajeRegistro(respuesta.data.mensaje)
                      this.mostrarProveedores()
                      this.dialog = false
                  } else if (respuesta.data.ok == false) {
                      this.mensajeError(respuesta.data.errorModificar) || this.mensajeErrorCodigo(respuesta.data.error)
                  }
              })
          }
        },

        mensajeRegistro: function(mensaje) { 
            Swal.fire(
                {
                icon: 'success',
                title: 'Genial!',
                text: mensaje,
                showConfirmButton: false,
                timer: 1500
            }
            )
        },

        mensajeExistosoActivar: function(mensajeActivar) { 
            Swal.fire(
                {
                    icon: 'success',
                    title: 'Genial!',
                    text: mensajeActivar,
                    showConfirmButton: false,
                    timer: 2000
                }
            )
        },

        mensajeDesactivar: function(mensajeDesactivar) { 
            Swal.fire(
                {
                icon: 'success',
                title: 'Genial!',
                text: mensajeDesactivar,
                showConfirmButton: false,
                timer: 2000
            }
            )
        },

        mensajeError:function(errorModificar) {
            Swal.fire( 
                { 
                icon:'error',
                title:errorModificar,
                showConfirmButton: false,
                timer: 1500
                }
            )
        },

        mensajeErrorActivo:function(errorActivo) {
            Swal.fire( 
                { 
                icon:'error',
                title:errorActivo,
                showConfirmButton: false,
                timer: 1500
                }
            )
        },

        mensajeErrorActivar:function(errorActivar) {
            Swal.fire( 
                { 
                icon:'error',
                title:errorActivar,
                showConfirmButton: false,
                timer: 1500
                }
            )
        },

        mensajeErrorDesactivar:function(errorDesactivar) {
            Swal.fire( 
                { 
                icon:'error',
                title:errorDesactivar,
                showConfirmButton: false,
                timer: 1500
                }
            )
        },

        mensajeErrorCodigo:function(error) {
            Swal.fire( 
                { 
                icon:'error',
                title:error,
                showConfirmButton: false,
                timer: 1500
                }
            )
        },

        cerrarModalProveedor: function () {
            this.dialogCrear = false
        },

        cerrarModalEditar: function(){
            this.dialog  = false
        },

        limpiar:function(){
            this.$refs.validacion.resetValidation()
            this.$refs.validacion.reset()
        },

    },
};
</script>
<style>
#titulo{
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif;
    font-size: 15px;  
}

#cabecera{
  padding: 13px;
  border-left: 15px solid#1F618D; 
  border-right: 1px solid #EEEEEE;
  border-top: 1px solid #EEEEEE;
  border-bottom: 1px solid #EEEEEE;
}

</style>