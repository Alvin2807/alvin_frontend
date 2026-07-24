<template>
   <v-app>
      <v-container>
        <v-card class="mt-5 elevation-0">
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
            <v-divider></v-divider>
            <v-card-text>
                <v-row class="mt-3">
                    <v-col
                        cols="12"
                        sm="10"
                    >
                        <v-autocomplete
                            v-model="editedItem.fk_solicitado"
                            :items="despachos"
                            item-text="descripcion"
                            item-value="codigo"
                            label="Elija un Despacho"
                            color="#1A5276"
                            dense
                            type="text"
                            class="caption my-input"
                            autocomplete="off"
                            no-data-text="No hay datos disponibles"
                            clearable
                            @click:clear="limpiarData()"
                        >
                        </v-autocomplete>
                    </v-col>
                    <v-btn
                        @click="buscar()"
                        class="elevation-0 white--text"
                        color="#1A5276"
                    ><v-icon>search</v-icon>
                        buscar
                    </v-btn>
                </v-row>
                <v-toolbar flat v-if="DataInformacion">
                    <v-spacer></v-spacer>
                    <v-col
                        cols="3"
                        sm="3"
                    >
                    <v-text-field
                        v-model="search"
                        label="Busqueda"
                        single-line
                        dense
                        hide-details
                        clearable
                        class="caption"
                        color="#1A5276"  
                        placeholder="Busqueda"
                        append-icon="mdi-magnify"
                        >
                    </v-text-field>
                    </v-col>
                </v-toolbar>
              
                <v-data-table
                    class="mt-3 elevation-0"
                    no-data-text="No hay solicitudes para mostrar"
                    :footer-props="{itemsPerPageText: 'Solicitudes por páginas'}"
                    no-results-text="No se encontro ningún resultado"
                    :items-per-page="10"
                    :headers="headers"
                    :items="desserts"
                    :search="search"
                    :loading="datos"
                    loading-text="Cargando por favor espere..."
                    v-if="DataInformacion"
                    >
                     <v-progress-linear v-show="progressBar" slot="progress" color="#1A5276" indeterminate></v-progress-linear>
                    <template v-slot:[`item.actions`]="{item}">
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
                                <v-icon>done</v-icon>
                                </v-btn>
                            </template>
                            <span>Confirmar</span>
                        </v-tooltip>
                        <v-tooltip v-if="item.estado_solicitud === 'Pendiente'" top>
                            <template v-slot:activator="{on, attrs}">
                                <v-btn
                                    small
                                    fab
                                    text
                                    v-on="on"
                                    v-bind="attrs"
                                    color="teal"
                                    @click="editar(item)"
                                >  <v-icon>edit</v-icon>
                                </v-btn>
                                
                            </template>
                            <span>Editar</span>
                        </v-tooltip>
                        <v-tooltip top>
                            <template v-slot:activator="{on, attrs}">
                                <v-btn
                                    small
                                    fab
                                    text
                                    v-on="on"
                                    v-bind="attrs"
                                    color="info"
                                    @click="verdetalle(item)"
                                >  <v-icon>visibility</v-icon>
                                </v-btn>
                                
                            </template>
                            <span>Ver detalle</span>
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

    <v-overlay 
    :value="overlayData" 
    :opacity="opacity">
    <v-progress-circular
      indeterminate  
      size="200"
      color="#1A5276"
      width="15"
    ><h3 height="100px" class="text-lg-h6">Buscando...</h3>
    </v-progress-circular>
    </v-overlay>    

   </v-app>
</template>
<script>
import {mapState} from 'vuex'
import API from '@/api'
export default {
    name: 'SiFrontendMisSolicitudes',

    data() {
        return {
            titulo:-1,
            editedTitulo:-1,
            datos:true,
            search:'',
            overlay:false,
            overlayData:false,
            progressBar:true,
            buscarInfo:false,
            opacity:0,
            DataInformacion:false,
            dessertsCopia:'',
            totalPendiente:{},
            editedItem:{
                fk_solicitado:''
            },
            headers: 
            [
                {text: 'Tipo de solicitud',align: 'start',sortable: false,value: 'tipo_solicitud'},
                { text: 'Orden compra', value: 'orden_compra'},
                { text: 'No. de caja menuda', value: 'no_caja_menuda'},
                { text: 'Cant. pedida', value: 'cantidad_pedida', filterable:false},
                { text: 'Cant. recibida', value: 'cantidad_recibida', filterable:false},
                { text: 'Cant. almacén', value: 'recibida_en_almacen', filterable:false},
                { text: 'Cant. Sitio', value: 'recibida_en_sitio', filterable:false},
                { text: 'Estado', value: 'estado_solicitud'},
                { text:'Acciones', value:'actions', sortable:false}
            ],
            desserts:[],
            despachos:[]
        };
    },

    computed: {
        ...mapState(['loginDatos','rolesUsuarios']),
        formTitulo () { 
            return this.editedTitulo === -1 ? 'solicitudes de compras' : ''
        },
    },

    mounted() {
        this.mostrarInformacion()
    },

    methods: {
        mostrarInformacion(){
            const codigo_despacho = localStorage.getItem('codigo_despacho');
                
            if (!codigo_despacho) {
                this.$router.push({path:'/'}); 
            } 
            this.loginDatos.codigo_despacho = codigo_despacho
            this.mostrarSolicitud()
            this.mostrarTotalSolicitudPendiente()
            this.mostrarOtrosDespachos()
        },

       async mostrarSolicitud(){
            this.datos = true
            const respuesta  = await API .get('solicitudes_compras_de_mi_despacho')
            this.desserts    = respuesta.data.data
            this.dessertsCopia = respuesta.data.data
            this.datos = false
            return
        },

        async mostrarTotalSolicitudPendiente(){
            const respuesta = await API.get('total_solicitudes_pendientes_mias/' + this.loginDatos.codigo_despacho)
            this.totalPendiente = respuesta.data.data
            return

        },

        salir(){
            this.overlay = true
            setTimeout(()=>{
                this.overlay = false
                this.$router.push({path:'/inicio'})
            },3000)
        },

        editar: function(item,val){
            if (item.fk_tipo_solicitud === 1) {
                this.overlay = true
                setTimeout(() => {
                    this.overlay = false
                    this.modificarOrden(val,item)
                }, 
                3000
                )
            } else if (item.fk_tipo_solicitud === 2) {
                this.overlay = true
                setTimeout(() => {
                    this.overlay = false
                    localStorage.setItem('id_solicitud', item.id_solicitud);
                    this.$router.push({path:'/editar-caja-menuda'});
                }, 
                3000
                )
            }
        },

        modificarOrden: function (val,item) { 
            localStorage.setItem('id_solicitud', item.id_solicitud);
            this.$router.push({path:'/editar-orden-compra'});
            return val
        },

        confirmarSolicitud:function(item){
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

        verdetalle:function(item){
            if (item.fk_tipo_solicitud === 1) {
                this.overlay = true
                setTimeout(() => {
                    this.overlay = false
                    localStorage.setItem('id_solicitud', item.id_solicitud);
                    this.$router.push({path:'/detalle_de_mi_solicitud'});
                }, 
                    3000
                )
            } else if (item.fk_tipo_solicitud == 2) {
                this.overlay = true
                setTimeout(() => {
                    this.overlay = false
                    localStorage.setItem('id_solicitud', item.id_solicitud);
                    this.$router.push({path:'/detalles-de-solicitud-caja-menuda'});
                }, 
                    3000
                )
            }
        },

        async  mostrarOtrosDespachos(){
            const respuesta = await API.get('mostrar_despachos')
            this.despachos = respuesta.data.data
            return
        },


        limpiarData(){
            this.desserts = this.dessertsCopia
            this.overlayData = false
            this.DataInformacion = false
           
        },

        buscar(){
            this.overlayData = true
            setTimeout(()=>{
                this.overlayData = false
                const words = this.desserts
                const result = words.filter(word => word.fk_solicitado === this.editedItem.fk_solicitado);
                this.desserts = result
                this.DataInformacion = true
            },3000)
        },

      

      
        
    },
};
</script>
<style>
#cabeceraTitulo{
    padding: 13px;
    border-left: 15px solid#1F618D;
}

#titulo{
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif;
    font-size: 15px;  
}

#totalSolicitud{
    font-family: Garamond, serif;
    font-size: 20px;
    font-weight: bold;
}
</style>