<template>
    <v-app style="background:#D5DBDB;">
        <v-container>
            <v-card class="elevation-0 mt-5">
                <v-toolbar class="elevation-0" id="cabeceraTituloFR">
                    <div class="text-left">
                        <h3 id="tituloTabla">{{tituloTabla.toUpperCase()}}</h3>
                    </div>
                </v-toolbar>
                <v-divider></v-divider>
                <v-toolbar
                    flat
                    class="elevation-0 mt-5" height="70"
                >
                <v-spacer></v-spacer>
                <v-col
                    cols="12"
                    sm="6"
                    md="3"
                >
                    <v-text-field
                        v-model="search"
                        label="Buscar por número de control"
                        single-line
                        hide-details
                        dense
                        class="caption mt-5"
                        color="#1A5276"  
                        clearable
                        append-icon="mdi-magnify"
                        placeholder="Buscar por número de control"
                    >
                    </v-text-field>
                </v-col>
                </v-toolbar>
                <v-card-text>
                    <v-data-table
                        :headers="datos"
                        :items="desserts"
                        class="elevation-0"
                        :footer-props="{itemsPerPageText: 'FR por páginas'}"
                        :items-per-page="10"
                        :search="search"
                        no-data-text="No hay solicitudes para mostrar"
                        :loading="cargar"
                        loading-text="Cargando solicitudes por favor espere..."
                        no-results-text="No se encontro ningun resultado"
                    >

                    <template v-slot:[`item.estado`]="{item}">
                        <v-tooltip top>
                            <template v-slot:activator="{on, attrs}">
                                <v-chip
                                    v-on="on"
                                    v-bind="attrs"
                                    :color="getColorEstado(item.estado)"
                                    dark
                                >
                                    {{item.estado}}
                                </v-chip>
                            </template>
                            <span v-if="item.estado === 'P'">Pendiente</span>
                            <span v-if="item.estado === 'C'">Completo</span>
                        </v-tooltip>
                    </template>

                    <template v-slot:[`item.actions`]="{item}">
                        <v-tooltip v-if="item.estado === 'P'"  top>
                            <template v-slot:activator="{on, attrs}">
                                <v-btn
                                    v-on="on"
                                    v-bind="attrs"
                                    color="#1A5276" 
                                    text
                                    fab
                                    small
                                    class="elevation-0"
                                    @click="confirmarFR(item)"
                                >
                                <v-icon>check</v-icon>
                                </v-btn>
                                <v-overlay :value="overlay" :opacity="opacity">
                                    <v-progress-circular
                                        indeterminate  
                                        size="200"
                                        color="#1A5276"
                                        width="15"
                                    >
                                    </v-progress-circular>
                                </v-overlay>
                            </template>
                            <span>Confirmar o cancelar FR</span>
                        </v-tooltip>

                        <v-tooltip v-if="item.estado === 'P'"  top>
                                <template v-slot:activator="{on, attrs}">
                                    <v-btn
                                        v-on="on"
                                        v-bind="attrs"
                                        class="mx-3"
                                        fab
                                        text
                                        small
                                        color="success"
                                        @click="editarFR(item)"
                                    >
                                    <v-icon>edit</v-icon>

                                    </v-btn>
                                    <v-overlay :value="overlay" :opacity="opacity">
                                        <v-progress-circular
                                            indeterminate  
                                            size="200"
                                            color="#1A5276"
                                            width="15"
                                        >
                                        </v-progress-circular>
                                    </v-overlay>
                                </template>
                                <span>Editar FR</span>
                        </v-tooltip>
                    </template>
                    </v-data-table>
                </v-card-text>
                
            
            
            
            </v-card> 
        </v-container>
    </v-app>
</template>
<script>
import API from '@/api'
import { mapActions } from 'vuex'
import { mapMutations } from 'vuex'
import { mapState } from 'vuex'
export default {
    data () { 
        return { 
            search:'',
            editedtTitulo: 1,
            titulo:-1,
            opacity:0,
            editedIndex:-1,
            cargar:false,
            isActive: false,
            overlay: false,
            desserts:[],
            datos:[
               {text:'N° de control', value:'no_control'},
               {text: 'Unidad solicitante', value:'despacho',filterable:false},
               {text:'Solicitado por',value:'solicitado_por', filterable:false},
               {text:'Estado', value:'estado', filterable:false},
               {text:'Acciones', value:'actions', sortable:false}
            ],

           
            estado:[
                {
                   id:'P',
                   descripcion:'Pendiente' 
                },

                {
                    id:'A',
                    descripcion:'Completo'

                }
            ],

            editedItem:{
                //despacho:''
                no_control:''
            }
        }
    },
   

    mounted () {
        this.mostrarFR();
    },

    computed: {
        ...mapState(['frAriculos']),
        ...mapState(['detallesFR']),
        
        tituloTabla () {
            return this.editedtTitulo === 1 ? 'solicitudes de fr pendientes' : ''
        },

        tituloResultado () {
            return this.editedtTitulo === 1 ? 'Mostrando ' : ''
        },

        contarListaFR () { 
            return this.desserts.length + ' solicitud de FR pendientes'
        },

        spanCrearFR () { 
            return this.editedtTitulo === 1 ? 'Crear FR' : ''
        },

        tituloFormulario () { 
            return this.titulo === -1 ? 'formulario de confirmación de fr' : ''
        }
    
    },


     watch: {
    
    },

    created () {
      this.initialize()
    // Leer la información de estado en sessionStorage cuando se carga la página
    
    },

    

    methods: {
   
       ...mapMutations(['mostarFRPendientes']),
       ...mapActions(['mostrarArticulosFR']),
        initialize () {
            this.desserts = []
        },

       

        mostrarFR: function () { 
            this.cargar = true
            API
            .get('fr')
            .then(respuesta=> { 
                this.desserts = respuesta.data.data
                this.cargar = false
            })
        },


        getColorEstado: function (estado) { 
            if (estado == 'P') {
                return 'orange'
            } else if (estado == 'C') {
                return 'green'
            } else {
                return 'black'
            }
        },

        traerDetallesFR: function (val,item) { 
           localStorage.setItem('id_fer_encabe', item.id_fer_encabe);
            this.$router.push({path:'/confirmarFR'});
            console.log(item);
            return val
        },

        editarFR: function (item,val) { 
            this.overlay = true
            setTimeout(() => {
                this.overlay = false
                this.modificarFR(val,item)
            }, 
            3000
            )
          return val
        },

        confirmarFR: function (item,val) { 
            this.overlay =  true
            setTimeout(() => {
                this.overlay = false
                this.traerDetallesFR(val,item)
            }, 3000);
            return val
        },

        modificarFR: function(val,item) { 
            localStorage.setItem('id_fer_encabe', item.id_fer_encabe);
            this.$router.push({path:'/editar-fr'});
            return val
        }

       
    }
}
</script>

<style>
#cabeceraTituloFR{
     padding: 13px;
     border-left: 15px solid#1F618D; 
}

#tituloTabla{
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif;
    font-size: 15px;  
}
</style>