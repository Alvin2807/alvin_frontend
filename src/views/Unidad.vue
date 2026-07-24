<template>
    <v-app style="background:#ECEFF1;">
        <v-container>
            <v-card class="mt-5">
              <v-toolbar height="100" flat class="elevation-1">
                <v-toolbar-title class="mx-5 mt-10 mx-auto">
                  <div class="text-left">
                    <h3 class="text-h6">{{formTitle.toUpperCase()}}</h3>
                  </div>
                </v-toolbar-title>
              </v-toolbar>
                <v-card-text>
                    <v-form ref="validarRegistro">
                        <v-container>
                            <v-row>
                                <v-col
                                    col="12"
                                    sm="6"
                                    md="4"
                                >
                                    <v-text-field
                                        v-model="editedItemUnidad.medida"
                                        label="Descripción"
                                        color="blue darken-4"
                                        maxlength="100"
                                        autocomplete="off"
                                        :rules="$rules.required"
                                        class="caption mt-3 my-input"
                                    >
                                    </v-text-field>
                                </v-col>
                                <v-col
                                    cols="12"
                                    sm="6"
                                    md="2"
                                >
                                    <v-text-field
                                        v-model="editedItemUnidad.factor_unidad"
                                        label="Factor unidad"
                                        color="blue darken-4"
                                        maxlength="100"
                                        autocomplete="off"
                                        class="caption mt-3 my-input"
                                        type="number"
                                        min="1"
                                        :rules="$rules.required"
                                        v-on="verificarFactorUnidad(editedItemUnidad.factor_unidad)"
                                    >
                                    </v-text-field>
                                </v-col>
                                <v-col>
                                  <v-tooltip top>
                                    <template v-slot:activator="{on,attrs}">
                                      <v-btn
                                        color="blue darken-4"
                                        class="white--text mt-5"
                                        sm
                                        v-on="on"
                                        v-bind="attrs"
                                        :loading="cargarBotonRegistro"
                                        :disabled="btnRegistro"
                                        @click="registrarUnidad()"
                                      >
                                      crear
                                      </v-btn>
                                    </template>
                                    <span>Crear unidad de medida</span>
                                  </v-tooltip>
                                  <v-tooltip top>
                                    <template v-slot:activator="{ on, attrs }">
                                        <v-btn
                                            color="red"
                                            class="white--text mt-5 mx-3"
                                            v-bind="attrs"
                                            v-on="on"
                                            sm
                                            @click="limpiararUnidad()"
                                        >
                                            <v-icon color="white" class="mx-1">remove</v-icon>
                                            limpiar
                                        </v-btn>
                                    </template>
                                  <span>Limpiar</span>
                                  </v-tooltip>
                                </v-col>
                            </v-row>

                            <v-alert 
                              type="error"
                              outlined
                              v-if="mensajeErrorFactor"
                            >
                            El factor unidad debe ser <strong>menor e igual</strong> a 99.

                            </v-alert>
                        </v-container>
                    </v-form>
                      <v-toolbar
                        flat
                        class="elevation-1 mt-5" height="70"
                    >
                      <v-col
                            cols="3"
                            sm="6"
                          >
                              <v-text-field
                              v-model="search"
                              prepend-inner-icon="search"
                              label="Buscar por descripción"
                              single-line
                              hide-details
                              dense
                              outlined
                              color="blue darken-4"
                              clearable
                              autocomplete="off"
                              class="caption"
                              placeholder="Buscar por descripción"
                          >
                          </v-text-field>
                      </v-col>
                    </v-toolbar>

                   
                <v-data-table
                    :headers="headers"
                    :items="desserts"
                    class="elevation-1 mt-5"
                    :search="search"
                    :items-per-page="5"
                    no-data-text="No hay unidades de medidas para mostrar"
                    :footer-props="{itemsPerPageText:'Unidades de medidas por páginas'}"
                    :loading="datos"
                    loading-text="Cargando datos por favor espere..."
                    no-results-text="No se encontro ningun resultado"
                >

                    <template v-slot:[`item.actions`]="{ item }">
                      <v-tooltip top>
                        <template v-slot:activator="{on, attrs}">
                          <v-icon
                              md
                              class="mr-2"
                              v-on="on"
                              v-bind="attrs"
                              v-if="rolesUsuarios.usuarioRol1 === permisoDesactivar.rol"
                              @click="editItem(item)"
                          >
                          mode_edit
                          </v-icon>
                        </template>
                        <span>{{spanModificarMedidas}}</span>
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
                  <v-toolbar flat class="elevation-1" height="100">
                    <v-toolbar-title class="mx-auto">
                      <h3 class="text-h6">{{formTitulo.toUpperCase()}}</h3>
                    </v-toolbar-title>
                  </v-toolbar>
                    <v-card-text>
                      <v-form ref="validacion">
                        <v-container>
                              <span class="text-lg-h6">Campos obligarorios *</span>
                            <v-row>
                            <v-col
                                cols="12"
                                sm="6"
                                md="9"
                            >
                                <v-text-field
                                  v-model="editedItem.medida"
                                  label="Descripción de unidad de medida *"
                                  color="blue darken-4"
                                  maxlength="100"
                                  autocomplete="off"
                                  class="caption mt-5 my-input"
                                  :rules="$rules.required"
                                ></v-text-field>
                            </v-col>
                            <v-col
                                cols="12"
                                sm="6"
                                md="3"
                            >
                                <v-text-field
                                v-model="editedItem.factor_unidad"
                                label="Factor unidad *"
                                color="blue darken-4"
                                maxlength="100"
                                autocomplete="off"
                                class="caption mt-5"
                                type="number"
                                min="1"
                                :rules="$rules.required"
                                v-on="verificarFactorUnidadEdicion(editedItem.factor_unidad)"
                                ></v-text-field>
                            </v-col>
                        
                            </v-row>
                             <v-alert 
                              type="error"
                              outlined
                              v-if="mensajeErrorFactorEdicion"
                            >
                            El factor unidad debe ser <strong>menor e igual</strong> a 99.

                            </v-alert>
                        </v-container>
                      </v-form>
                    
                    </v-card-text>

                    <v-card-actions>
                    <v-spacer></v-spacer>

                    <v-btn
                        color="red"
                        @click="close"
                        class="mr-2 white--text"
                    >
                        Cancelar
                    </v-btn>
                      
                      <v-btn
                          color="blue darken-4"
                          class="ma-2 white--text"
                          :loading="cargarBotonEditar"
                          :disabled="btnEditar"
                          @click="editarUnidadMedida()"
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
import API from "@/api"
import {mapState} from 'vuex'
import 'sweetalert2/dist/sweetalert2.min.css';
  export default {
   
    data () {
      return { 
        dialog:false,
        mensajeErrorFactor:false,
        mensajeErrorFactorEdicion:false,
        btnEditar:false,
        btnRegistro:false,
        cargarBotonRegistro:false,
        cargarBotonEditar:false,
        search:'',
        loading:false,
        datos:true,
        loader:null,
        headers: [
           
            { text: 'Descripción', value: 'medida', class:'blue-grey lighten-4'},
            { text: 'Factor Unidad', value: 'factor_unidad', class:'blue-grey lighten-4', filterable:false},
            { text: 'Acciones', value: 'actions', sortable: false, class:'blue-grey lighten-4'},
        ],
        desserts: [],
        editedIndex: -1,
        editedTitulo:1,
        editedItem: {
         medida:'',
          factor_unidad:'',
          usuario:''
        },
        
        editedItemUnidad:{
          medida:'',
          factor_unidad:'',
          usuario:''
        },

    }
    },

    mounted() {
        this.mostrarUnidadMedidas();
    },

    computed: {
      ...mapState(['loginDatos', 'rolesUsuarios']),
      formTitle () {
        return this.editedTitulo === 1 ? 'formulario de crear unidades de medidas' : ''
      },

      spanModificarMedidas () { 
        return this.editedTitulo === 1 ? 'Modificar' : ''
      },

      spanEliminarcarMedidas () { 
        return this.editedTitulo === 1 ? 'Eliminar' : ''
      },

      formTitulo () { 
        return this.editedTitulo === 1 ? 'formulario de editar unidad de medida' : ''
      },

      permisoDesactivar () { 
        return this.loginDatos
      },

    },

    watch: {
      dialog (val) {
        val || this.close()
      },

       loader () {
        const l = this.loader
        this[l] = !this[l]
        setTimeout(() => (this[l] = false), 1000)
        this.loader = null
        this.mostrarUnidadMedidas();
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
        this.dialog = true
      },

     

      close () {
        this.dialog = false
        this.mensajeErrorFactorEdicion = false
        this.btnEditar = true
      },


      editarUnidadMedida () {
        this.editedItem.usuario = this.loginDatos.fk_usuario
       
       if (this.$refs.validacion.validate()) {
         this.loader = 'cargarBotonEditar'
         API
         .put('editar_unidad_medida', this.editedItem)
         .then(respuesta => { 
           if (respuesta.data.ok) {
             this.dialog = false
             this.mensajeEditarUnidad(respuesta.data.modificado)
             this.mostrarUnidadMedidas();
           } else if (respuesta.data.data == null) {
            this.mensajeErrorExisteMovimiento(respuesta.data.mensajeError)
           } else if (respuesta.data.ok == false) {
             this.mensajeErrorEditarUnidad(respuesta.data.errorMensaje)
           }
         })
         
       }
      },

      mostrarUnidadMedidas: function () { 
        this.datos = true
          API 
          .get('unidad_de_medidas')
          .then(resp => { 
            this.desserts = resp.data.data
            this.datos = false
          })
      },

      mensajeEditarUnidad: function (modificado) { 
        Swal.fire( 
          { 
            icon:'success',
            title:'Genial!',
            text: modificado,
            showConfirmButton: false,
            timer: 2000 
          }
        )
      },

      mensajeErrorEditarUnidad: function (errorMensaje) { 
         Swal.fire({ 
          icon: 'error',
          title: errorMensaje,
          confirmButtonColor:'#B71C1C'
        })
      },

      mensajeErrorExisteMovimiento: function (mensajeError) { 
         Swal.fire({ 
          icon: 'error',
          title: mensajeError,
          confirmButtonColor:'#B71C1C'
        })
      },

      registrarUnidad: function () { 
        this.editedItemUnidad.usuario = this.loginDatos.fk_usuario
        if (this.$refs.validarRegistro.validate()) {
          this.loader = 'cargarBotonRegistro'
          API 
          .post('unidad_de_medidas', this.editedItemUnidad)
          .then(respuesta => { 
              if (respuesta.data.ok) {
                  this.mostrarUnidadMedidas()
                  this.mensajeRegistroUnidad(respuesta.data.aprovado);
                  this.resetRegistro();
              } else { 
                  this.mensajeErrorRegistro(respuesta.data.validar)
              }
          })
         
        }
       
      },

      resetRegistro: function() { 
        this.$refs.validarRegistro.reset();
        this.$refs.validarRegistro.resetValidation();
        },

      limpiararUnidad: function () { 
        this.resetRegistro();
      },

      mensajeErrorRegistro: function (validar) { 
         Swal.fire({
              icon: 'error',
              title: validar,
              confirmButtonColor:'#B71C1C'
            })
        },

      mensajeRegistroUnidad: function (aprovado) { 
             Swal.fire({
              icon: 'success',
              title: 'Genial!',
              text: aprovado,
              showConfirmButton: false,
              timer: 2000
             
            })
        },

        verificarFactorUnidad: function (factor_unidad) {
          if (factor_unidad >= 100) {
            this.mensajeErrorFactor = true
            this.btnRegistro = true
          } else if (factor_unidad <= 99) {
            this.mensajeErrorFactor = false
            this.btnRegistro = false
          }
        },

        verificarFactorUnidadEdicion: function(factor_unidad) {
          if (factor_unidad >= 100) {
            this.mensajeErrorFactorEdicion = true
            this.btnEditar = true
          } else if (factor_unidad <= 99) {
            this.mensajeErrorFactorEdicion = false
            this.btnEditar = false
          }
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
