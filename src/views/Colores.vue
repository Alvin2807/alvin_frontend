<template>
   <v-app style="background:#D5DBDB;">
       <v-container>
         <v-card class="elevation-0 mt-5">
            <v-toolbar  class="elevation-0" id="cabeceraTitulo">
                <div>
                    <h3 id="titulo">{{formTitulo.toUpperCase()}}</h3>
                </div>
            </v-toolbar>
             <v-divider></v-divider>
              
            <v-card-text>
               
                <v-form ref="validarRegistro">
                    <v-container>
                        <v-row>
                            <v-col
                                cols="12"
                                sm="6"
                                md="6"
                            >
                                <v-text-field
                                    v-model="editedItemColor.descripcion"
                                    label="Descripción del color"
                                    color="#1A5276"
                                    class="caption my-input"
                                    autocomplete="off"
                                    clearable
                                    dense
                                >
                                </v-text-field>
                            </v-col>
                            <v-col>
                                <v-btn
                                    color="#1A5276"
                                    class="elevation-0"
                                    id="btnAccion"
                                    :loading="cargarBotonRegistro"
                                    @click="registrarColor()"
                                >
                                registrar
                                </v-btn>
                            </v-col>
                        
                        </v-row>
                    </v-container>
                </v-form>

                <v-col
                    cols="12"
                    sm="6"
                    md="6"
                >
                <v-text-field
                    v-model="search"
                    label="Busqueda"
                    single-line
                    hide-details
                    prepend-inner-icon="search"
                    color="#1A5276"
                    class="caption"
                    autocomplete="off"
                    clearable
                    dense
                    outlined
                    placeholder="Buscar"
                >
                </v-text-field>
                </v-col>


                <v-data-table
                    no-data-text="No hay colores para mostrar"
                    :headers="headers"
                    :items="desserts"
                    :footer-props="{itemsPerPageText:'Colores por páginas'}"
                    :loading="datos"
                    :search="search"
                    class="elevation-0"
                    loading-text="Cargando colores por favor espere..."
                    no-results-text="No se encontro ningun resultado"
                    :items-per-page="10"
                >
                

                <template v-slot:[`item.actions`]="{item}">
                    <v-btn 
                        small
                        color="green"
                        class="elevation-1 white--text"
                        v-if="rolesUsuarios.usuarioRol1 === permisoDesactivar.rol"
                        @click="editarColor(item)"
                    >
                     Editar
                    </v-btn>
                    <v-overlay :value="overlay" :opacity="opacity">
                        <v-progress-circular
                        indeterminate
                        size="200"
                        color="#1A5276"
                        :width="15"
                        dark
                        ><h3>Por favor espere...</h3></v-progress-circular>
                    </v-overlay>
                   
                </template>

                </v-data-table>
                
            </v-card-text>

            <v-dialog 
                v-model="dialogEditarColor"
                max-width="800px"
                transition="fab-transition"
                persistent
            >
                <v-card>
                   
                    <v-card-text>
                   
                    <v-divider></v-divider>
                    <div class="text-center">  
                        <h3 id="cabeceraModalEditar">{{tituloFormulario.toUpperCase()}}</h3>
                    </div>
                    <v-divider></v-divider>
                        <v-form ref="validarModificar">
                            <v-container>
                                <v-row>
                                    <v-col
                                        cols="12"
                                        sm="6"
                                        md="12"
                                    >
                                        <v-text-field
                                            v-model="editedItem.color"
                                            label="Descripción del color"
                                            color="#1A5276"
                                            class="caption mt-10 my-input"
                                            autocomplete="off"
                                            clearable
                                            dense
                                            maxlength="100"
                                            :rules="$rules.required"
                                        >
                                        </v-text-field>
                                    </v-col>
                                </v-row>
                            </v-container>
                        </v-form>
                    </v-card-text>
                    <v-card-actions>
                        <v-spacer></v-spacer>
                        <v-btn 
                            color="red"
                            class="elevation-0"
                            id="btnAccion"
                            @click="cancelarModifica()"
                        >
                            cancelar
                        </v-btn>
                        <v-btn 
                            color="#1A5276"
                            class="elevation-0"
                            id="btnAccion"
                            :loading="cargarBotonModificar"
                            :disabled="cargarBotonModificar"
                            @click="modificarColor()"
                        >
                            guardar
                        </v-btn>
                    </v-card-actions>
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
   
    data() { 
        return { 
            editedTitulo:-1,
            datos:false,
            loader:null,
            opacity:0,
            overlay:false,
            colorExiste:'',
            dialogEditarColor:false,
            cargarBotonRegistro:false,
            cargarBotonModificar:false,
            search:'',
            editedItemColor:{
                descripcion:'',
                usuario:''
            },
            editedItem:{ 
               color:'',
               usuario:''
            },

            eliminarDatos: { 
                id_color:''
            },
            headers: 
            [
                { 
                    text:'Descripción del color',
                    align: 'start',
                    sortable: false,
                    value: 'descripcion',
                    class:'blue-grey lighten-4'
                },

                { text:'Editar', value:'actions', sortable:false, class:'blue-grey lighten-4'}
            ],

            desserts: []
        }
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
        formTitulo () { 
            return this.editedTitulo === -1 ? 'formulario de registrar colores' : ''
        },

        tituloFormulario () { 
            return this.editedTitulo === -1 ? 'formulario de editar color' : ''
        },

        permisoDesactivar () { 
            return this.loginDatos
      },


    },

    created () { 
        this.initialize();
    },
    
    mounted() {
        this.mostrarColores();
    },

    methods: { 
        initialize () 
        { 
            this.desserts = []
        },

        mostrarColores: function () { 
            this.datos = true
            API
            .get('colores')
            .then(respuesta=> { 
                this.desserts = respuesta.data.data
                this.datos = false
            })
        },

        editarColor: function (item) { 
            API
            .get('verificar_color_existe_detalle_articulo/' + item.id_color)
            .then(respuesta=>{
                this.colorExiste = respuesta.data.data;
                if (this.colorExiste > 0) {
                    Swal.fire( 
                        { 
                            icon:'error',
                            title: 'No se puede editar el color ' + item.descripcion,
                            confirmButtonColor:'#B71C1C'
                        }
                    )
                } else  {
                   
                    this.overlay = true
                    setTimeout(() => {
                    this.overlay = false
                    this.editedItem.color = item.descripcion
                    this.editedItem.id_color = item.id_color
                    this.dialogEditarColor = true
                    }, 
                    3000
                    )
                    
                    
                }
            })
        },

        registrarColor: function () { 
            this.editedItemColor.usuario = this.loginDatos.fk_usuario
            if (this.editedItemColor.descripcion == '' || this.editedItemColor.descripcion == null) {
                Swal.fire({
                    icon: 'error',
                    title: 'El campo descripción del color es obligatorio',
                    confirmButtonColor:'#B71C1C'
                    })
            } else { 
                this.loader = 'cargarBotonRegistro'
                 API
                .post('colores', this.editedItemColor)
                .then(respuesta => { 
                    if (respuesta.data.ok) {
                        this.mostrarColores()
                        this.mensajeRegistrarColores(respuesta.data.aprobado)
                        this.reset();
                    } else if (respuesta.data.ok == false) {
                        this.mensajeErrorColor(respuesta.data.error) 
                    } 
                }) 
            }
            
            
        },

        

         mensajeRegistrarColores: function (aprobado) { 
            Swal.fire( 
                {
                    icon:'success',
                    title:'Genial!',
                    text: aprobado,
                    showConfirmButton:false,
                    timer:2000
                }
            )
        },

        mensajeErrorColor: function (error) { 
            Swal.fire( 
                { 
                    icon:'error',
                    title:error,
                    confirmButtonColor:'#B71C1C'
                }
            )
        },

        mensajeExisteColor: function (mensajeExiste) { 
            Swal.fire( 
                { 
                    icon:'error',
                    title:mensajeExiste,
                    confirmButtonColor:'#B71C1C'
                }
            )
        },

        reset: function () { 
            this.$refs.validarRegistro.reset();
            this.$refs.validarRegistro.resetValidation();
        },


        cancelarModifica: function () { 
            this.dialogEditarColor = false
        },

        modificarColor: function () { 
            
            if (this.$refs.validarModificar.validate()) {
                this.editedItem.usuario = this.loginDatos.fk_usuario
                this.loader = 'cargarBotonModificar'
                API 
                .put('editar_color', this.editedItem)
                .then(respuesta=>{ 
                    if (respuesta.data.ok) {
                        this.mostrarColores()
                        this.dialogEditarColor = false
                        this.mensajeEditarColores(respuesta.data.modificado)
                        this.resetModificar();
                    } else if (respuesta.data.ok == false) {
                         return  this.mensajeErrorColorEditar(respuesta.data.errorEditar || 'Ya existe el color ' + this.editedItem.color) 
                       
                    } 
                })
            }
           
        },

        mensajeEditarColores: function (modificado) { 
            Swal.fire( 
                {
                    icon:'success',
                    title:'Genial!',
                    text: modificado,
                    showConfirmButton:false,
                    timer:2000
                }
            )
        },

        mensajeErrorColorEditar: function (errorEditar) { 
            Swal.fire( 
                { 
                    icon:'error',
                    title:errorEditar,
                    confirmButtonColor:'#B71C1C'
                }
            )
        },

        resetModificar: function () { 
            this.$refs.validarModificar.reset();
            this.$refs.validarModificar.resetValidation();
        },

    

    }
}
</script>
<style>
.my-input input{
  text-transform: uppercase;
}

#cabeceraTitulo{
    padding: 13px;
    border-left: 15px solid#1A5276; 
}

#titulo{
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif;
    font-size: 15px;   
}

#btnAccion{
    font-family: "Trebuchet MS", Helvetica, sans-serif; 
    padding: 15px; 
    color: white;
    height:50px;
    width:50%;
}

#cabeceraModalEditar {
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif; 
    padding: 15px; 
}
</style>