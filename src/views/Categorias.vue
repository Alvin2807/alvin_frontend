<template>
   <v-app>
    <v-container>
        <v-card class="elevation-0">
            <v-toolbar class="elevation-0" id="cabeceraTitulo">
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
                <v-form ref="validacion">
                    <v-row class="mt-5">
                        <v-col
                            cols="3"
                            sm="4"
                            >
                            <v-text-field
                                v-model="editedItem.descripcion"
                                label="Categoría"
                                color="#1A5276"
                                class="caption my-input"  
                                maxlength="100"
                                autocomplete="off"
                                type="text"
                                :rules="$rules.required"
                                dense
                            >
                            </v-text-field>
                        </v-col>
                        <v-btn-toggle
                            v-model="botones"
                        >
                        <v-btn
                            color="#1A5276"
                            text
                            outlined
                            :disabled="disabledRegistrar"
                            :loading="btnRegistrar"
                            v-if="rolesUsuarios.usuarioRol1 ===  permisoDesactivar.rol"
                            @click="registrar()"
                        >
                        registrar
                        </v-btn>
                        <v-btn
                            color="#1A5276"
                            text
                            outlined
                            :disabled="disabledGuardar"
                            :loading="btnGuardar"
                            v-if="rolesUsuarios.usuarioRol1 ===  permisoDesactivar.rol"
                            @click="guardar()"
                        >
                        guardar
                        </v-btn>
                        <v-btn
                            color="#1A5276"
                            text
                            outlined
                            v-if="rolesUsuarios.usuarioRol1 ===  permisoDesactivar.rol"
                            @click="limpiar()"
                        >
                        limpiar
                        </v-btn>
                        </v-btn-toggle>

                    </v-row>
                </v-form>
                <v-toolbar class="elevation-0">
                <v-spacer></v-spacer>
                <v-col
                    cols="3"
                    sm="3"
                    >
                    <v-text-field
                        v-model="busqueda"
                        label="Buscar"
                        single-line
                        dense
                        hide-details
                        clearable
                        class="caption"
                        color="#1A5276"  
                        placeholder="Buscar"
                        append-icon="mdi-magnify"
                    >
                    </v-text-field>
                </v-col>
                </v-toolbar>
                <v-data-table
                    :headers="headers"
                    no-data-text="No se encontro resultado para mostrar"
                    :footer-props="{itemsPerPageText: 'Categorías por páginas'}"
                    :items-per-page="10"
                    no-results-text="No se econtro ningún resultado"
                    :search="busqueda"
                    :items="desserts"
                    :loading="datos"
                    loading-text="Cargando Por favor espere..."
                >
                    <template v-slot:[`item.actions`]="{item}">
                        <v-btn
                            @click="editar(item)"
                            small
                            text
                            fab
                            color="#1A5276"
                            v-if="rolesUsuarios.usuarioRol1 ===  permisoDesactivar.rol"
                        >
                        <v-icon>edit</v-icon>
                        </v-btn>
                        <v-btn
                            @click="addGrupo(item)"
                            small
                            text
                            fab
                            color="primary"
                            v-if="rolesUsuarios.usuarioRol1 ===  permisoDesactivar.rol"
                        >
                        <v-icon>add</v-icon>
                        </v-btn>
                    </template>
                    <v-progress-linear v-show="progressBar" slot="progress"  color="#1A5276" indeterminate></v-progress-linear>
                </v-data-table>
            </v-card-text>
        </v-card>
    </v-container>
    <v-overlay
        :value="overlay"
        :opacity="opacity"
    >
    <v-progress-circular
        indeterminate
        size="200"
        color="#1A5276"
        width="15"
    >
    </v-progress-circular>
    </v-overlay>
    <v-dialog
        v-model="dialog"
        transition="fab-transition"
        max-width="600px"
        persistent
    >
        <v-card>
            <v-toolbar class="elevation-0" id="cabeceraModal">
                <div class="text-left">
                    <h3 id="titulo">{{formTituloDialog.toUpperCase()}}</h3>
                </div>
                <v-spacer></v-spacer>
                    <v-btn
                text
                sm
                fab
                @click="cerrarModalGrupo()"
            >
            X
            </v-btn>
            </v-toolbar>
            <v-card-text>
                <span class="font-weight-medium">Categoría:
                    {{datosGrupos.descripcion}}
                </span>
                <v-form ref="validarGrupo">
                    <v-row class="mt-3">
                        <v-tooltip right>
                            <template v-slot:activator="{on,attrs}">
                                <v-btn
                                color="#1A5276"
                                sm
                                text
                                fab
                                v-on="on"
                                v-bind="attrs"
                                class="elevation-0 mx-3"
                                @click="agregarGrupo()"
                                >
                                <v-icon>add</v-icon>
                                </v-btn>
                            </template>
                            <span>Agregar grupo</span>
                        </v-tooltip>
                
                    </v-row>
                    <div 
                        v-for="(grupo, index) in datosGrupos.grupos" 
                        v-bind:key="index + grupo"
                    >
                        <v-row class="mt-3">
                            <v-col
                                cols="12"
                                sm="12"
                                >
                                <v-text-field
                                    v-model="grupo.descripcion"
                                    label="Grupo"
                                    color="#1A5276"
                                    class="caption my-input"  
                                    maxlength="100"
                                    autocomplete="off"
                                    type="text"
                                    :rules="$rules.required"
                                    dense
                                >
                                </v-text-field>
                            </v-col>
                        </v-row>
                        <div v-if="index">
                            <v-tooltip right>
                            <template v-slot:activator="{on,attrs}">
                                <v-btn
                                    color="red"
                                    text
                                    v-on="on"
                                    v-bind="attrs"
                                    class="elevation-0"
                                    @click="quitar()"
                                >
                                <v-icon>remove</v-icon>
                                </v-btn>
                            </template>
                            <span>Eliminar de la lista</span>
                            </v-tooltip>
                        </div>
                    </div>
                </v-form>
            </v-card-text>
            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn
                    color="#1A5276"
                    sm
                    class="elevation-0 white--text"
                    :loading="btnRegistrarGrupo"
                    @click="registrarGrupo()"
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
import {mapState} from 'vuex'
import API from '@/api'
import 'sweetalert2/dist/sweetalert2.min.css';
export default {
    name: 'SiFrontendCategorias',

    data() {
        return {
            titulo: -1,
            overlay:false,
            opacity:0,
            busqueda:'',
            btnRegistrarGrupo:false,
            datos:true,
            loader:null,
            dialog:false,
            editedIndex:-1,
            btnRegistrar:false,
            btnGuardar:false,
            disabledRegistrar:false,
            disabledGuardar:true,
            progressBar:true,
            existeCategoria:{},
            botones:null,
            editedItem:{
                descripcion:'',
                usuario:''
            },
            datosGrupos:{
                fk_categoria:'',
                descripcion:'',
                usuario:'',
                grupos:[
                    {
                        descripcion:''
                    }
                ]
            },
            headers:
            [
                {text:'Categorías', value:'descripcion'},
                {text:'Editar/Agregar Grupo', value:'actions'}
            ],
            desserts:[]
        };
    },

    watch: {
        loader (){
            const l = this.loader
            this[l] = !this[l];
            setTimeout(() =>(this[l] = false),1000)
            this.loader = null
        }
    },

    computed: {
        ...mapState(['loginDatos','rolesUsuarios']),
        formTitulo(){
            return this.titulo === -1 ? 'categorías' : ''
        },

        formTituloDialog(){
             return this.titulo === -1 ? 'registrar grupo' : ''
        },

        permisoDesactivar () { 
            return this.loginDatos
        },
    },

    mounted() {
        this.informacion()
    },

    methods: {
        informacion (){
            const codigo_despacho = localStorage.getItem('codigo_despacho')
            if (!codigo_despacho) {
              this.$router.push({path:'/'})  
            }
            this.loginDatos.codigo_despacho = codigo_despacho
            this.mostrarCategorias()
        },
        salir(){
           this.overlay = true 
           setTimeout(() =>{
               this.overlay = false
               this.$router.push({path:'/perfil'})
           },3000)
        },

        async  mostrarCategorias(){
            this.datos = true
            const respuesta = await API .get('categorias')
            this.desserts = respuesta.data.data
            this.datos = false 
            return
        },

        async registrar () {
            if (this.$refs.validacion.validate()) {
                this.loader = 'btnRegistrar'
                const registrar = async () =>{
                    try {
                       this.editedItem.usuario = this.loginDatos.fk_usuario
                       const respuesta = await API.post('categorias', this.editedItem) 
                       if (respuesta.data.ok == true) {
                           if (respuesta.data.existe) {
                               this.mensajeExisteCategoria(respuesta.data.existe)
                           } else {
                               this.mostrarCategorias()
                               this.mensajeRegistroCategoria(respuesta.data.aprobado)
                               this.limpiar()
                           }
                       } else if (respuesta.data.ok == false) {
                           this.mensajeErrorCategoria(respuesta.data.errorRegistro)
                       }
                    } catch (error) {
                        if (error) {
                            Swal.fire({
                                icon:'error',
                                title:'hubo un error con el administrador del sistema',
                                showConfirmButton:false,
                                timer:1500
                            })
                        }
                    }
                }
                return registrar()
            }
        },

        limpiar(){
            this.$refs.validacion.resetValidation()
            this.$refs.validacion.reset()
            this.disabledGuardar   = true
            this.disabledRegistrar = false
        },

        mensajeExisteCategoria:function(existe){
            Swal.fire({
                icon:'error',
                title:existe,
                showConfirmButton:false,
                timer:1500
            })
        },

        mensajeErrorCategoria:function(errorRegistro){
            Swal.fire({
                icon:'error',
                title:errorRegistro,
                showConfirmButton:false,
                timer:1500
            })
        },

        mensajeRegistroCategoria:function(aprobado){
            Swal.fire({
                icon:'success',
                title:'!Genial',
                text: aprobado,
                showConfirmButton:false,
                timer:2000
            })
        },

       async editar(item){
           const respuesta = await API.post('verificar_si_existe_categoria_en_compra/' + item.id_categoria)
           if (respuesta.data.ok == true) {
               Swal.fire({
                   icon:'error',
                   title:respuesta.data.mensajeExisteCompra,
                   showConfirmButton:false,
                   timer:1500
               })
           } else {
               this.overlay = true
               setTimeout(()=> {
                   this.overlay = false
                   this.editedIndex = this.desserts.indexOf(item)
                   this.editedItem  = Object.assign({}, item)
                   this.disabledGuardar   = false
                   this.disabledRegistrar = true
               },3000)
           }

        },

       async guardar(){
           if (this.$refs.validacion.validate()) {
               this.loader = 'btnGuardar'
               const guardar = async () =>{
                   try {
                       this.editedItem.usuario = this.loginDatos.fk_usuario
                     const respuesta = await API.put('editar_categoria', this.editedItem)  
                     if (respuesta.data.ok == true) {
                         if (respuesta.data.existeCategoria) {
                             Swal.fire({
                                 icon:'error',
                                 title:respuesta.data.existeCategoria,
                                 showConfirmButton:false,
                                 timer:1500
                             })
                         } else {
                            Swal.fire({
                                icon:'success',
                                title:'!Genial',
                                text:respuesta.data.modificado,
                                showConfirmButton:false,
                                timer:1500
                            })
                            this.mostrarCategorias()
                            this.limpiar()
                         }
                     } else if (respuesta.data.ok == false) {
                        Swal.fire({
                            icon:'error',
                            title:respuesta.data.errorModifica,
                            showConfirmButton:false,
                            timer:1500
                        })
                     }
                   } catch (error) {
                       if (error) {
                            Swal.fire({
                                icon:'error',
                                title:'Hubo un error consulte con el administrador del sistema',
                                showConfirmButton:false,
                                timer:1500
                            })
                       }
                   }
               }
               return guardar()
           }

        },

        addGrupo(item){
            this.overlay = true
            setTimeout(()=>{
                this.overlay = false
                this.dialog  = true
                this.datosGrupos.fk_categoria = item.id_categoria
                this.datosGrupos.descripcion  = item.descripcion
                this.datosGrupos.usuario = this.loginDatos.fk_usuario
            },3000)
        },

        cerrarModalGrupo(){
            this.dialog = false
            this.limpiar()
        },

        agregarGrupo:function(){
            this.datosGrupos.grupos.push({
                descripcion:''
            })
        },

        quitar:function(){
            this.datosGrupos.grupos.splice(this.editedItndex, 1)
        },

        registrarGrupo: function(){
            if (this.$refs.validarGrupo.validate()) {
                this.loader = 'btnRegistrarGrupo'
                console.log(this.datosGrupos);
            }
        }
    },
};
</script>
<style>
#cabeceraTitulo{
  padding: 13px;
  border-left: 15px solid#1F618D; 
  border-right: 1px solid #EEEEEE;
  border-top: 1px solid #EEEEEE;
  border-bottom: 1px solid #EEEEEE;
}

.my-input input{
  text-transform: uppercase;
}

#titulo{
  color: #1A5276;
  font-family: "Trebuchet MS", Helvetica, sans-serif;
  font-size: 15px;  
}

#cabeceraModal{
  padding: 1px;
  border-right: 1px solid #EEEEEE;
  border-bottom: 1px solid #EEEEEE;
}
</style>