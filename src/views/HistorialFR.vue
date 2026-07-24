<template>
    <v-app>
        <v-container>
            <v-card class="elevation-0 mt-5">
                <v-toolbar class="elevation-0" id="cabeceraTituloHistorialFR">
                    <div>
                        <h3 id="tituloHistorialFR">{{formTitulo.toUpperCase()}}</h3>
                    </div>
                </v-toolbar>
               <v-divider></v-divider>
               
                <v-card-text>
                    <v-toolbar class="elevation-0">
                        <v-spacer></v-spacer>
                        <v-col
                            cols="12"
                            sm="3"
                        >
                            <v-text-field
                                v-model="search"
                                label="Busqueda"
                                single-line
                                hide-details
                                dense
                                class="caption"
                                color="#1A5276"  
                                clearable
                                placeholder="Busqueda"
                                append-icon="mdi-magnify"
                            >
                            </v-text-field>
                        </v-col>
                    </v-toolbar>
                   
                   <v-data-table 
                        :headers="headers"
                        :items="desserts"
                        class="elevation-0"
                        :items-per-page="10"
                        :search="search"
                        no-data-text="No se encontro ningún FR para mostrar"
                        :footer-props="{itemsPerPageText: 'FR por páginas'}"
                        :loading="datos"
                        loading-text="Cargando Por favor espere..."
                        no-results-text="No se econtro ningún resultado"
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
                            
                                {{ item.estado }}
                                </v-chip>
                            </template>
                        <span v-if="item.estado == 'P'">Pendiente</span>
                        <span v-if="item.estado == 'C'">Completado</span>
                        </v-tooltip>
                    </template>

                    <template v-slot:[`item.actions`]="{ item }">
                        <v-tooltip top>
                            <template v-slot:activator="{on,attrs}">
                                <v-btn
                                    small
                                    fab
                                    text
                                    color="#1A5276"
                                    class="elevation-0"
                                    v-on="on"
                                    v-bind="attrs"
                                    @click="verHistorial(item)"
                                >
                                <v-icon class="mr-1">edit</v-icon>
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
                            <span>Detalle y Revertir</span>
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
export default {
    

    data() {
        return {
            editedTitulo:-1,
            search:'',
            datos:true,
            overlay:false,
            opacity:0,
            headers: 
            [
                {
                text: 'Número de control',
                align: 'start',
                sortable: false,
                value: 'no_control',
                
                },
                { text: 'Despacho', value: 'despacho', },
                { text: 'Solicitado_por', value: 'solicitado_por'},
                { text: 'Estado', value: 'estado', filterable:false},
                { text: 'Acciones', value: 'actions', sortable: false},
            ],
      
            desserts: [],
        };
    },

    computed: {
        formTitulo(){ 
            return this.editedTitulo === -1 ? 'historial de fr' : ''
        }
    },

    mounted() {
        this.mostrarInformacion()
    },

    methods: {
        mostrarInformacion: function() { 
            this.datos = true
            API
            .get('mostrar_historial_fr')
            .then(respuesta=>{ 
                this.desserts = respuesta.data.data
                this.datos = false
            })
        },

         getColor: function (estado) {
            if (estado == 'P') return 'orange' 
            else if (estado =='C') return 'green'
            else return 'black'
        },

        verHistorial: function (item) { 
            this.overlay = true
             setTimeout(() => {
                this.overlay = false
                localStorage.setItem('id_fer_encabe', item.id_fer_encabe);
                this.$router.push({path:'/detalle-de-fr'});
            }, 
            3000
            )
        },
    },
};
</script>
<style scoped>
#cabeceraTituloHistorialFR{
    padding: 13px;
    border-left: 15px solid#1F618D;
}

#tituloHistorialFR{
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif;
    font-size: 15px;    
}
</style>