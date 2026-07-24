<template>
    <v-app style="background:#D5DBDB;">
        <v-container>
            <v-card class="elevation-0 mt-5">
                <v-toolbar class="elevation-0" id="cabeceraTituloMovimiento">
                    <div class="text-center">
                        <h3 id="tituloTabla">{{tituloTabla.toUpperCase()}}</h3>
                    </div>
                </v-toolbar>
                <v-divider></v-divider>
            <v-card-text>
                <v-toolbar class="elevation-0">
                    <v-spacer></v-spacer>
                    <v-col
                        cols="12"
                        sm="4"
                    >
                        <v-text-field
                            v-model="search"
                            label="Buscar por No. de movimiento y tipo de traspaso"
                            single-line
                            hide-details
                            dense
                            class="caption mt-5"
                            color="#1A5276" 
                            clearable
                            placeholder="Buscar por No. de movimiento y tipo de traspaso"
                            append-icon="mdi-magnify"
                        >
                        </v-text-field>
                    </v-col>
                </v-toolbar>
                <v-data-table 
                    class="mt-3 elevation-0"
                    no-data-text="No hay traspaso para mostrar"
                    :footer-props="{itemsPerPageText: 'Traspaso por páginas'}"
                    no-results-text="No se econtro ningún resultado"
                    :items-per-page="10"
                    :headers="headers"
                    :items="desserts"
                    :search="search"
                    :loading="datos"
                    loading-text="Cargando por favor espere..."
                >
                <template v-slot:[`item.estado`]="{ item }">
                    <v-tooltip top>
                        <template v-slot:activator="{on, attrs}">
                            <v-chip
                                :color="getColor(item.estado)"
                                dark
                                v-on="on"
                                v-bind="attrs"
                            >
                            {{item.estado}}
                            </v-chip>
                        </template>
                    <span v-if="item.estado == 'P'">Pendiente</span>
                    <span v-if="item.estado == 'C'">Completado</span>
                    </v-tooltip>
                </template>

                <template v-slot:[`item.tipo_movimiento`]="{ item }">
                    <v-tooltip top>
                        <template v-slot:activator="{on, attrs}">
                            <v-chip
                                :color="getColorTraspaso(item.tipo_movimiento)"
                                dark
                                v-on="on"
                                v-bind="attrs"
                            >
                            {{item.tipo_movimiento}}
                            </v-chip>
                        </template>
                    <span v-if="item.tipo_movimiento == 'TRS'">Traspaso de salida</span>
                    <span v-if="item.tipo_movimiento == 'TRE'">Traspaso de entrada</span>
                    <span v-if="item.tipo_movimiento == 'NTS'">Nota de salida</span>
                    <span v-if="item.tipo_movimiento == 'NTE'">Nota de entrada</span>
                    </v-tooltip>
                </template>

                <template v-if="!datos" v-slot:[`item.actions`]="{ item }">
                
                    <v-tooltip top>
                        <template v-slot:activator="{on, attrs}">
                        <v-btn
                            class="mx-3 elevation-0"
                            small
                            text
                            fab
                            color="#1A5276"
                            v-on="on"
                            v-bind="attrs"
                            v-if="rolesUsuarios.usuarioRol1 ===  permisoDesactivar.rol"
                            v-show="ocultarBtn"
                            @click="editarTraspaso(item)"
                        >
                        <v-icon>mode_edit</v-icon>
                        
                        </v-btn>
                        <v-overlay :value="overlayEditar" :opacity="opacity">
                            <v-progress-circular
                            indeterminate  
                            size="200"
                            color="#1A5276"
                            width="15"
                            >
                            </v-progress-circular>
                        </v-overlay>
                        </template>
                        <span>{{spanModificar}}</span>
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
import { mapMutations } from 'vuex'
import { mapActions } from 'vuex'
import { mapState } from 'vuex'

export default {
    name: 'SiFrontendListadoTraspaso',

    data() {
        return {
            titulo:-1,
            search:'',
            datos:true,
            opacity:0,
            overlayEditar:false,
            ocultarBtn:true,
            editedTitulo: 1,
            headers:[
                {text:'No. de traspaso', value:'no_movimiento', class:'blue-grey lighten-4'},
                {text:'Despacho de origen', value:'despacho_origen', class:'blue-grey lighten-4',filterable:false},
                {text:'Despacho de destino', value:'despacho_destino', class:'blue-grey lighten-4',filterable:false},
                {text:'Tipo de traspaso', value:'tipo_movimiento', class:'blue-grey lighten-4'},
                {text:'Estado', value:'estado', class:'blue-grey lighten-4', filterable:false},
                {text: 'Acciones', value: 'actions', sortable: false, class:'blue-grey lighten-4'},
            ],
            desserts:[]
        };
    },

    computed: {
        ...mapState(['movimientos']),
        ...mapState(['loginDatos']),
        ...mapState(['movimientoTraspaso']),
        ...mapState(['rolesUsuarios']),
        tituloTabla() {
            return this.titulo === -1 ? 'listado de traspaso pendientes' : ''
        },

        permisoDesactivar () { 
            return this.loginDatos
        },

        spanModificar() { 
            return this.editedTitulo === 1 ? 'Modificar' : ''
        },

    },

    mounted() {
        this.mostrarTraspaso();
    },

    methods: {
        ...mapMutations(['mostrarTraspasoPendientes']),
        ...mapActions(['mostrarTraspasoMovimientosPendientes']),

        mostrarTraspaso:function(){
            this.datos = true
            API
            .get('mostrar_traspaso_pendiente')
            .then(respuesta=> { 
                this.desserts = respuesta.data.data
                this.datos = false
            })
        },

        getColor: function (estado) {
            if (estado == 'P') return 'orange' 
            else if (estado =='C') return 'green'
            else return 'black'
        },

        getColorTraspaso: function(tipo_movimiento){ 
            if (tipo_movimiento == 'TRS') return 'blue' 
            else if (tipo_movimiento =='TRE') return 'cyan darken-4'
            else if (tipo_movimiento =='NTS') return '#880E4F'
            else if (tipo_movimiento =='NTE') return 'purple darken-4'
            else return 'black'
        },

        editarTraspaso:function(item) {
            this.overlayEditar = true
            setTimeout(() => {
                this.overlayEditar = false
                this.modificarTraspaso(item)
                }, 
                3000
            )
        },

        modificarTraspaso:function(item){
            if (item.tipo_movimiento == 'TRS') {
                if (!item.id_movimiento_enc == null) {
                    return
                }
                localStorage.setItem('id_movimiento_enc', item.id_movimiento_enc);
                this.$router.push({path:'/editar-traspaso-de-salida'});
            } else if (item.tipo_movimiento == 'TRE') {
                if (!item.id_movimiento_enc == null) {
                    return
                }
                localStorage.setItem('id_movimiento_enc', item.id_movimiento_enc);
                this.$router.push({path:'/editar-traspaso-de-entrada'});
            } else if (item.tipo_movimiento == 'NTE' || item.tipo_movimiento == 'NTS') {
                localStorage.setItem('id_movimiento_enc', item.id_movimiento_enc);
                this.$router.push({path:'/editar_nota_de_entrega'});
            }
           
        
        },

    },
};
</script>

<style>
#tituloTabla{
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif;
    font-size: 15px;  
}

#cabeceraTituloMovimiento{
     padding: 13px;
     border-left: 15px solid#1F618D; 
}
</style>