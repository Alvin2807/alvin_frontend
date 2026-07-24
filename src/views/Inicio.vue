<template>
    <v-app id="fondoSistema">
        <v-container>
            <v-row>
               <v-container>
                   <v-row>
                        <v-card width="200px" class="mx-3 mt-5 elevation-0" id="cardSolicitud">
                            <v-card-text class="text-center">
                                 <h3 class="text-center" id="tituloInicio">Solicitudes de compras</h3>
                                <span id="tituloData">{{total_solicitudes}}</span>
                            </v-card-text>
                        </v-card>
                        <v-card width="200px" class="mx-3 mt-5 elevation-0" id="cardUnidadAlmacen">
                            <v-card-text class="text-center">
                                 <h3 class="text-center" id="tituloInicio">Unidades en almacén</h3>
                                <span id="tituloData">{{unidadesAlmacen}}</span>
                            </v-card-text>
                        </v-card>
                      
                        <v-card width="200px" class="mx-3 mt-5 elevation-0" id="cardTotalSolicitud">
                            <v-card-text class="text-center">
                                 <h3 class="text-center" id="tituloInicio">Total de solicitudes pendientes</h3>
                                <span id="tituloData">{{totalSolicitudPendientes}}</span>
                            </v-card-text>
                        </v-card>
                   </v-row>
               </v-container>
            </v-row>
            <v-card class="elevation-0 mt-5" id="cardCompras">
                <v-toolbar class="elevation-0">
                    <div>
                        <h3 id="tituloInicio">Últimas compras confirmadas ({{totalConfirmadas}})</h3>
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
                    class="mt-5 elevation-0"
                    :headers="headers"
                    :items="desserts"
                    :items-per-page="5"
                    :search="search"
                    no-data-text="No se encontro ningún solicitud de compra"
                    :footer-props="{itemsPerPageText: 'Solicitudes por páginas'}"
                    :loading="datosInfo"
                    loading-text="Cargando por favor espere..."
                    no-results-text="No se econtro ningún resultado"
                    >
                     <v-progress-linear v-show="progressBar" slot="progress" color="#1A5276" indeterminate></v-progress-linear>
                </v-data-table>
            </v-card>
        </v-container>
    </v-app>
</template>
<script>
import API from '@/api'
import {mapState} from 'vuex'
export default {
    name: 'SiFrontendInicio',

    data() {
        return {
            titulo: -1,
            total_solicitudes:{},
            progressBar:true,
            search:'',
            datosInfo:true,
            totalConfirmadas:{},
            unidadesAlmacen:{},
            totalSolicitudPendientes:{},
            headers:
            [
                {text:'Fecha de orden', value:'fecha_orden'},
                {text:'Orden de compra', value:'orden_compra'},
                {text:'Fecha de fatura', value:'fecha_factura'},
                {text:'No de caja menuda', value:'no_caja_menuda'},
                {text:'Solicitado por', value:'solicitado_por'}
            ],
            desserts:[]
        };
    },

    computed: {
       ...mapState(['rolesUsuarios','loginDatos'])
        
    },

    mounted() {
        this.informacion()
    },

    methods: {
      informacion(){
        const codigo_despacho = localStorage.getItem('codigo_despacho');
        if (!codigo_despacho) {
            this.$router.push({path:'/'})
        } 
        this.loginDatos.codigo_despacho = codigo_despacho
        this.mostrarTotalSolicitud()
        this.mostrarCompras()
        this.mostrarUnidadesAlmacen()
        this.mostrarTotalSolicitudPendientes()
      },

      async mostrarTotalSolicitud(){
          const respuesta = await API.get('total_solicitud_de_compras')
          this.total_solicitudes = respuesta.data.data
          return
      },

      async mostrarCompras(){
          this.datosInfo = true
          const respuesta = await API.get('traer_ultimas_dies_compras')
          this.desserts   = respuesta.data.data
          this.totalConfirmadas =  respuesta.data.totalConfirmadas
          this.datosInfo = false
          return
      },

      async mostrarUnidadesAlmacen(){
          const respuesta = await API.get('cantidad_de_unidades_de_articulos_en_almacen')
          this.unidadesAlmacen = respuesta.data.data
          return
      },


      async mostrarTotalSolicitudPendientes(){
        const respuesta = await API.get('cantidad_de_solicitudes_pendientes')
        this.totalSolicitudPendientes = respuesta.data.data
        return
      }
        
    },
};
</script>
<style>
#tituloInicio{
  font-family: Verdana, sans-serif;
  font-size: 13px;
  color: black;
}

#tituloData{
  font-family: Tahoma, sans-serif;
  color: black;
  font-size: 25px;
  margin-top: 5px;
}

#fondoSistema{
    background-color: #EEEEEE;
}

#cardSolicitud{
    border-left: blue solid 20px;
}

#cardUnidadAlmacen{
    border-left:#4A148C solid 20px;
}

#cardCompras{
    border-left: teal solid 20px;
}

#cardArticulosStock{
    border-left: #00BCD4 solid 20px;
}

#cardTotalSolicitud{
  border-left: 
#FB8C00 solid 20px;   
}

</style>