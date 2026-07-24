<template>
    <v-app style="background:#ECEFF1;">
        <v-container>
            <v-card class="mt-5">
              <v-toolbar height="100" flat class="elevation-1">
                <v-toolbar-title class="mx-5 mt-10 mx-auto">
                  <div class="text-left">
                    <h3 class="text-h6">{{formTitulo.toUpperCase()}}</h3>
                  </div>
                </v-toolbar-title>
              </v-toolbar>

              <v-card-text>
                <v-toolbar flat  class="elevation-1 mt-5" height="70">
                  <v-col
                    cols="12"
                    sm="6"
                    >
                    <v-text-field
                      v-model="search"
                      prepend-inner-icon="search"
                      label="Busqueda"
                      single-line
                      hide-details
                      class="captions"
                      color="blue-grey darken-4" 
                      autocomplete="off"
                      clearable 
                      dense 
                      outlined
                      placeholder="Buscar"
                    ></v-text-field>
                  </v-col>
                </v-toolbar>
              </v-card-text>
            
                <v-data-table
                    :headers="headers"
                    :items="desserts"
                     class="my-input caption mt-5"
                    :search="search"
                    :items-per-page="10"
                    no-data-text="No hay datos disponibles"
                    :footer-props="{itemsPerPageText:'Subgrupos por páginas'}"
                    :loading="datos"
                    loading-text="Cargando datos por favor espere..."
                    no-results-text="No se encontro resultados"
                >
  
                    <template v-slot:[`item.actions`]="{ item }">
                      <v-tooltip top>
                        <template v-slot:activator="{on, attrs}">
                          <v-icon
                            md
                            v-on="on"
                            v-bind="attrs"
                            class="mr-2"
                            v-if="rolesUsuarios.usuarioRol1 ===  permisoDesactivar.rol"
                            @click="editItem(item)"
                          >
                           mode_edit
                          </v-icon>
                        </template>
                        <span>{{spanModificar}}</span>
                      </v-tooltip>
                    </template>
                </v-data-table>
            </v-card>
            <v-dialog
                v-model="dialog"
                max-width="800px"
                transition="fab-transition" 
            >
    
            <v-card>
                <v-toolbar flat class="elevation-1" height="100">
                  <v-toolbar-title class="mx-auto">
                  <h3 class="text-h6">{{formTitle.toUpperCase()}}</h3>
                  </v-toolbar-title>
                </v-toolbar>

                <v-card-text>
                  <v-form ref="validacion">
                    <v-container>
                        <v-row>
                        <v-col
                            cols="12"
                            sm="6"
                            md="12"
                        >
                            <v-text-field
                            v-model="editedItem.grupo"
                            label="Nombre de grupo"
                            autocomplete="off"
                            class="caption my-input"
                            color="blue-grey darken-4"
                            maxLength="100"
                            readonly
                            ></v-text-field>
                        </v-col>
                        </v-row>
                        <v-row>
                          <v-col
                              cols="12"
                              sm="6"
                              md="12"
                          >
                              <v-text-field
                                  v-model="editedItem.subgrupo"
                                  label="Nombre del subgrupo"
                                  clearable
                                  autocomplete="off"
                                  class="caption my-input"
                                  color="blue-grey darken-4"
                                  maxLength="100"
                                  dense
                                  :rules="$rules.required"
                              ></v-text-field>
                          </v-col>
                        </v-row>
                    </v-container>
                  </v-form>
                </v-card-text>

                <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn
                  color="red"
                  class="mr-2 white--text"
                  @click="close"
                >
                Cancelar
                </v-btn>
              
                <v-btn
                  color="blue darken-4"
                  class="ma-2 white--text"
                  :loading="cargarBoton"
                  :disabled="cargarBoton"
                  @click="modificarSubGrupo()"
                >
                guardar
                </v-btn>
                </v-card-actions>
            </v-card>
            </v-dialog>
        </v-container>
    </v-app>
</template>
<script src="sweetalert2.all.min.js"></script>
<script>
import API from "@/api"
import {mapState} from 'vuex'
import 'sweetalert2/dist/sweetalert2.min.css';
  export default {
   
    data () {
      return { 
        dialog: false,
        dialogDelete: false,
        cargarBoton:false,
        loader:null,
        search:'',
        datos:true,
        headers: [
            
            { text: 'Subgrupo', value: 'subgrupo', class:'blue-grey lighten-4'},
            { text: 'Grupo', value: 'grupo', class:'blue-grey lighten-4'},
            { text: 'Acciones', value: 'actions', sortable: false, class:'blue-grey lighten-4'},
                ],
        desserts: [],
        editedIndex: -1,
        editedTitulo:1,
        editedItem: {
         subgrupo:'',
          usuario:''
        },
        defaultItem: {
          descripcion:'' 
      },
      }
    },

    computed: {
      ...mapState(['loginDatos', 'rolesUsuarios']),
      formTitle () {
        return this.editedIndex === -1 ? '' : 'formulario de editar subgrupo'
      },

      formTitulo () { 
        return this.editedTitulo === 1 ? 'listado de subgrupos' : ''
      },


      spanModificar () { 
        return this.editedTitulo === 1 ? 'Modificar' : ''
      },

      spanEliminar () { 
        return this.editedTitulo === 1 ? 'Eliminar' : ''
      },

      spanGuardarSubgrupo () { 
        return this.editedTitulo === 1 ? 'Guardar cambios' : ''
      },

      spanCancelarSubgrupo () { 
        return this.editedTitulo === 1 ? 'Cancelar cambios' : ''
      },

      permisoDesactivar () { 
        return this.loginDatos
          
      },



    },

    mounted () { 
      this.mostrarSubgrupos();
    },

    watch: {
       loader () {
        const l = this.loader
        this[l] = !this[l]
        setTimeout(() => (this[l] = false), 1000)
        this.loader = null
        //this.mostrarSubgrupos();
      },
    },

    created () {
      this.initialize()
    },

    methods: {
      initialize () {
        this.desserts = [
         
        ]
      },

      editItem (item) {
        this.editedIndex = this.desserts.indexOf(item)
        this.editedItem = Object.assign({}, item)
        this.editedItem.grupo = item.id_grupo
        this.editedItem.grupo = item.grupo
        this.dialog = true
      },

      close () {
        this.dialog = false
      },

      

      modificarSubGrupo: function () {
        this.editedItem.usuario = this.loginDatos.fk_usuario
        if (this.$refs.validacion.validate()) {
         this.loader = 'cargarBoton'
         API
          .put('editar_subgrupo', this.editedItem)
          .then(respuesta => { 
            if (respuesta.data.ok) {
              this.dialog = false
              this.mensajeEditarSubgrupo(respuesta.data.modificado)
              this.mostrarSubgrupos();
            } else { 
               this.mensajeErrorEditarSubgrupo(respuesta.data.error)
            }
          }) 
        }
      },

      mostrarSubgrupos: function () { 
        this.datos = true
        API 
        .get('sub_grupos')
        .then(resp => { 
          this.desserts = resp.data.data
          this.datos = false
        })
      },

      mensajeEditarSubgrupo: function (modificado) { 
        Swal.fire( 
          { 
            icon:'success',
            title:'Genial!',
            text: modificado,
            showConfirmButton: false,
            timer:2000
          }
        )
      },

      mensajeErrorEditarSubgrupo: function (error) { 
        Swal.fire( 
          { 
            icon:'error',
            title:error,
            confirmButtonColor:'#B71C1C'
          }
        )
      }

    
    },
  }
</script>

<style>
  .custom-loader {
    animation: loader 1s infinite;
    display: flex;
  }
  .my-input input{
  text-transform: uppercase;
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
