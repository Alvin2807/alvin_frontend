<template>
    <v-app>
        <v-container>
          <v-card class="elevation-0 mt-5">
          <v-toolbar class="elevation-0" id="cabeceraTitulo">
            <div class="text-left">
              <h3 id="titulo">{{formTitulo.toUpperCase()}} 
                <span class="red--text">({{pendientes}})</span></h3>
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
             <v-spacer></v-spacer>
            <v-toolbar class="elevation-0">
            <v-spacer></v-spacer>
              <v-col
                cols="3"
                sm="4"
              >
            <v-text-field
                v-model="search"
                label="Buscar por orden de compra o caja menuda"
                single-line
                dense
                hide-details
                clearable
                class="caption"
                color="#1A5276"  
                placeholder="Buscar por orden de compra y caja menuda"
                append-icon="mdi-magnify"
              >
              </v-text-field>
              </v-col>
          </v-toolbar>

            <v-data-table
                :headers="headers"
                :items="desserts"
                class=" mt-3 elevation-0"
                :footer-props="{itemsPerPageText: 'Solicitudes por páginas'}"
                :items-per-page="10"
                :search="search"
                no-data-text="No hay solicitudes para mostrar"
                :loading="loading"
                loading-text="Cargando or favor espere..."
                no-results-text="No se encontro ninguna solicitud"
            >
            <template v-slot:[`item.actions`]="{ item }">
              <v-tooltip v-if="item.estado_solicitud === 'Pendiente'" top>
                <template v-slot:activator="{on,attrs}">
                  <v-btn
                    small
                    text
                    fab
                    color="#1A5276"
                    v-on="on"
                    v-bind="attrs"
                    v-if="item.fk_tipo_solicitud == 1"
                    @click="confirmarSolicitud(item)"
                  >
                  <v-icon class="mr-3">done</v-icon>
                  </v-btn>
                  <v-overlay :value="overlay" :opacity="opacity">
                    <v-progress-circular
                      indeterminate  
                      size="200"
                      color="#1A5276"
                      width="15"
                    ></v-progress-circular>
                  </v-overlay>
                </template>
                <span>Confirmar</span>
              </v-tooltip>

              <v-tooltip v-if="item.estado_solicitud === 'Pendiente'" top>
                <template v-slot:activator="{on,attrs}">
                  <v-btn
                    small
                    fab
                    text
                    color="#1A5276"
                    v-on="on"
                    v-bind="attrs"
                    @click="editarSolicitud(item)"
                  >
                  <v-icon class="mx-3">create</v-icon>
                  </v-btn>
                  <v-overlay :value="overlay" :opacity="opacity">
                    <v-progress-circular
                      indeterminate  
                      size="200"
                      color="#1A5276"
                      width="15"
                    ></v-progress-circular>
                  </v-overlay>
                </template>
                <span>Editar</span>
              </v-tooltip>
            </template>
            </v-data-table> 
          </v-card-text>
          </v-card>
    </v-container>
    </v-app>
</template>
<script src="sweetalert2.all.min.js"></script>
<script>
import API from '@/api'
import 'sweetalert2/dist/sweetalert2.min.css';
import {mapState} from 'vuex'
import { mapMutations } from "vuex";
import { mapActions } from 'vuex' 
  export default {
    data: () => ({
      overlay:false,
      opacity:0,
      search:'',
      editedTitulo:-1,
      loading:true,
      headers: [
        
        { text: 'Tipo de solicitud', value:'tipo_solicitud', filterable:false},
        { text: 'N° de Orden', value:'orden_compra'},
        { text: 'Despacho', value:'solicitado_por'},
        { text: 'N° de caja menuda', value:'no_caja_menuda'},
        { text: 'Cant. pedida', value:'cantidad_pedida'},
        { text: 'Cant. recibida', value:'cantidad_recibida'},
        { text: 'Cant. almacén', value:'recibida_en_almacen'},
        { text: 'Cant. sitio', value:'recibida_en_sitio'},
        { text: 'Acciones', value: 'actions', sortable: false},
      ],

      desserts: [],

    }),

   mounted() {
      this.mostrarSolicitudCajaMenuda()
   },

    computed: {
      ...mapState(['pendientes','rolesUsuarios','loginDatos','datos','Pendiente']),
      
      formTitulo () { 
          return this.editedTitulo === -1 ? 'solicitudes pendientes' : ''
      },

      spanConfirmarCompra () { 
        return this.editedTitulo === -1 ? 'Confirmar o cancelar solicitud' : ''
      },


     permisoDesactivar () { 
      return this.loginDatos
          
      },

    },

    created () {
      this.initialize()

    },

    methods: {
      ...mapMutations(['mostarAriculosPendientes']),
      ...mapActions(['mostrarSolicitudPendientes']),
    
      confirmarSolicitud (item) { 
      
        if (item.fk_tipo_solicitud === 1) {
            this.overlay = true
            setTimeout(() => {
              this.overlay = false
              localStorage.setItem('id_solicitud', item.id_solicitud);
              this.$router.push({path:'/confirmarSolicitud'});
            }, 
            3000
            )
        } 
        
      },

      
      editarSolicitud: function (item,val) { 
        if (item.fk_tipo_solicitud === 1) {
          this.overlay = true
          setTimeout(() => {
            this.overlay = false
            this.modificarOrden(val,item)
          }, 
          3000
          )
        } if (item.fk_tipo_solicitud === 2) {
           this.overlay = true
            setTimeout(() => {
            this.overlay = false
            this.modificarCajaMenuda(val,item)
            }, 
            3000
            )
        }
         
    },


    modificarCajaMenuda: function (val,item) {
      localStorage.setItem('id_solicitud', item.id_solicitud);
      this.$router.push({path:'/editar-caja-menuda'});
      return val
    },

      initialize () {
        this.desserts = [
        ]
      },
  
      mostrarSolicitudCajaMenuda () { 
        this.loading = true
          API
          .get('mostrar_ordenes_pendientes')
          .then(respuesta=> {
            this.desserts = respuesta.data.data
            this.loading = false
          })
      },


      modificarOrden: function (val,item) { 
       localStorage.setItem('id_solicitud', item.id_solicitud);
        this.$router.push({path:'/editar-orden-compra'});
        return val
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

  
    },
  }
</script>
<style>
.my-input input{
  text-transform: uppercase;
}

#cabeceraTitulo{
    padding: 13px;
    border-left: 15px solid#1F618D; 
    border-right: 1px solid #EEEEEE;
    border-top: 1px solid #EEEEEE;
    border-bottom: 1px solid #EEEEEE;
}

#titulo{
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif;
    font-size: 15px;  
}

</style>
