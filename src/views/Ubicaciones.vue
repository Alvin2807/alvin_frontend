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
                                    :rules="$rules.required"
                                    @click:clear="limpiarData()"
                                >
                                </v-autocomplete>
                            </v-col>
                            <v-btn
                                @click="buscar()"
                                class="elevation-0 white--text"
                                color="#1A5276"
                            >
                            <v-icon>search</v-icon>
                                buscar
                            </v-btn>
                        </v-row>
                    </v-form>
              
                    <v-toolbar flat  v-if="DataInformacion">
                        <v-spacer></v-spacer>
                        <v-col
                            cols="3"
                            sm="3"
                        >
                        <v-text-field
                            v-model="search"
                            label="Buscar por código y artículo"
                            single-line
                            dense
                            hide-details
                            clearable
                            class="caption"
                            color="#1A5276"  
                            placeholder="Buscar por código y artículo"
                            append-icon="mdi-magnify"
                            >
                        </v-text-field>
                        </v-col>
                    </v-toolbar>
                    <v-data-table
                        no-data-text="No hay artículos en ubicaciones"
                        :footer-props="{itemsPerPageText:'Artículos en ubicación por páginas'}"
                        :items-per-page="10"
                        no-results-text="No se encontro resultado"
                        :loading="datosInfo"
                        loading-text="Cargando por favor espere..."
                        :headers="campos"
                        :items="desserts"
                        v-if="DataInformacion"
                        :search="search"
                    >
                        <v-progress-linear
                            v-show="progressBar"
                            indeterminate
                            slot="progress"
                            color="#1A5276" 
                        >
                        </v-progress-linear>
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
                width="15"
                color="#1A5276"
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
    name: 'SiFrontendUbicaciones',

    data() {
        return {
            titulo: -1,
            overlay:false,
            opacity:0,
            datosInfo:true,
            progressBar:true,
            overlayData:false,
            dessertsCopia:'',
            DataInformacion:false,
            search:'',
            campos:
            [
                {text:'Código', value:'codigo'},
                {text:'Descripcion', value:'descripcion'},
                {text:'Marca', value:'marca',filterable:false},
                {text:'Modelo', value:'modelo',filterable:false},
                {text:'Deposito',value:'deposito',filterable:false},
                {text:'Localización', value:'localizacion', filterable:false},
                {text:'Stock', value:'cantidad_stock', filterable:false},
                {text:'¿Tiene detalle?', value:'detalle',filterable:false,}
            ],
            desserts:[],
            despachos:[],
             editedItem:{
                fk_solicitado:''
            },
        };
    },

    computed: {
        ...mapState(['loginDatos','rolesUsuarios']),
        formTitulo(){
            return this.titulo === -1 ? 'ubicaciones' : ''
        },

        permisoDesactivar () { 
        return this.loginDatos
        },
    },

    mounted() {
        this.informacion()
    },

    methods: {

        informacion(){
            const codigo_despacho = localStorage.getItem('codigo_despacho')
            if (!codigo_despacho) {
                this.$router.push({path:'/'})
            }

            this.loginDatos.codigo_despacho = codigo_despacho
            this.mostrarData()
            this.mostrarDespachos()
        },

        async mostrarData(){
            this.datosInfo  = true
            const respuesta = await API.get('ubicaciones_de_articulos_en_ubicacion')
            this.desserts   = respuesta.data.data
            this.dessertsCopia = respuesta.data.data
            this.datosInfo  = false
            return
        },


        salir(){
            this.overlay = true
            setTimeout(()=>{
                this.overlay = false
                this.$router.push({path:'/inicio'})
            },3000)
        },

        async mostrarDespachos(){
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
           if (this.$refs.validacion.validate()) {
                this.overlayData = true
                setTimeout(()=>{
                    this.overlayData = false
                    const words = this.desserts
                    const result = words.filter(word => word.fk_despacho === this.editedItem.fk_solicitado);
                    this.desserts = result
                    this.DataInformacion = true
                },3000)
           }
        },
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

#titulo{
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif;
    font-size: 15px;  
}

.my-input input{
  text-transform: uppercase;
}
</style>