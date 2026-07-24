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
                <v-toolbar class="elevation-0">
                    <v-spacer></v-spacer>
                    <v-col
                        cols="3"
                        sm="3"
                        >
                        <v-text-field
                            v-model="search"
                            label="Buscar por código o artículo"
                            single-line
                            dense
                            hide-details
                            clearable
                            class="caption"
                            color="#1A5276"  
                            placeholder="Buscar por código o artículo"
                            append-icon="mdi-magnify"
                        >
                        </v-text-field>
                    </v-col>
                </v-toolbar>
                <v-data-table
                    no-data-text="No hay artículos en almacén para mostrar"
                    no-results-text="No se encontro resultado"
                    :footer-props="{itemsPerPageText:'Artículos por páginas'}"
                    :items-per-page="10"
                    :headers="campos"
                    :items="desserts"
                    :loading="datosInfo"
                    loading-text="Cargando por favor espere..."
                    :search="search"
                >
                    <template v-slot:[`item.actions`]="{item}">
                        <v-tooltip top>
                            <template v-slot:activator="{on,attrs}">
                             <v-btn
                                v-on="on"
                                v-bind="attrs"
                                color="#1A5276"
                                text
                                class="elevation-0"
                                small
                                fab
                                @click="verDetalle(item)"
                             >
                             <v-icon>visibility</v-icon>
                             </v-btn>
                            </template>
                            <span>Ver detalle</span>
                        </v-tooltip>
                    </template>
                    <v-progress-linear
                        v-show="progessBar"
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
    </v-app>
</template>
<script>
import {mapState} from 'vuex'
import API from '@/api'
export default {
    name: 'SiFrontendArticulosAlmacen',

    data() {
        return {
            titulo: -1,
            overlay:false,
            opacity:0,
            datosInfo:true,
            progessBar:true,
            search:'',
            campos:
            [
                {text:'Código', value:'codigo'},
                {text:'Descripción', value:'descripcion'},
                {text:'Marca', value:'marca', filterable:false},
                {text:'Modelo', value:'modelo', filterable:false},
                {text:'Cantidad en almacén', value:'cantidad_almacen', filterable:false},
                {text:'Acciones', value:'actions', sortable:false}
            ],
            desserts:[]
        };
    },

    computed: {
        ...mapState(['loginDatos','rolesUsuarios']),
        formTitulo(){
            return this.titulo === -1 ? 'artículos en almacén' : ''
        }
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
            this.mostrarData()
        },


        salir(){
            this.overlay = true;
            setTimeout(()=>{
                this.overlay = false
                this.$router.push({path:'/inicio'})
            },3000)
        },

        async mostrarData(){
            this.dataInfo   = true
            const respuesta = await API.get('articulos_en_almacen')
            this.desserts   = respuesta.data.data
            this.datosInfo  = false
            return
        },

        verDetalle:function(item){
            if (item.id_articulo) {
                this.overlay = true
                setTimeout(()=>{
                    this.overlay = false
                    localStorage.setItem('id_articulo', item.id_articulo);
                    this.$router.push({path:'/detalle-de-articulo-en-almacen'})
                },3000)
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

#titulo{
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif;
    font-size: 15px;  
}

.my-input input{
  text-transform: uppercase;
}
</style>