<template>
   <v-app style="background:#ECEFF1;">
       <v-container>
          <v-card class="elevation-0">
             <v-toolbar flat>
                 <v-toolbar-title class="overline">
                     <v-icon class="mx-1">create</v-icon>
                     {{formTitulo.toUpperCase()}}
                 </v-toolbar-title>
             </v-toolbar>

             <v-card-text>
                 <v-toolbar width="400" height="300" flat id="codigoQR">

                 </v-toolbar>
                 <span id="spancodigo">{{spanCodigoQR}}</span>
                   <v-divider
                    class="mt-3"
                   >

                   </v-divider>
                 <v-toolbar flat>
                     <v-toolbar-title class="overline">
                         <span>{{spanDetalles.toUpperCase()}}</span>
                     </v-toolbar-title>
                 </v-toolbar>
                 <v-container>
                     <v-form>
                        <v-row>
                            <v-col
                                cols="12"
                                sm="6"
                                md="2"
                            >
                                <v-text-field
                                    v-model="editedItem.numero_activo"
                                    color="blue darken-4"
                                    class="caption"
                                    autocomplete="off"
                                    clearable
                                    label="Número activo"
                                    outlined
                                    dense
                                >
                                </v-text-field>
                            </v-col>

                            <v-col
                                cols="12"
                                sm="6"
                                md="6"
                            >
                                <v-text-field
                                    v-model="editedItem.descripcion"
                                    color="blue darken-4"
                                    class="caption"
                                    autocomplete="off"
                                    clearable
                                    label="Descripción"
                                    outlined
                                    dense
                                >
                                </v-text-field>
                            </v-col>

                            <v-col
                                cols="12"
                                sm="6"
                                md="4"
                            >
                                <v-text-field
                                    v-model="editedItem.codigo_barra"
                                    color="blue darken-4"
                                    class="caption"
                                    autocomplete="off"
                                    clearable
                                    label="Código de barra"
                                    outlined
                                    dense
                                >
                                </v-text-field>
                            </v-col>

                            <v-col
                                cols="12"
                                sm="6"
                                md="4"
                            >
                                <v-autocomplete
                                    v-model="editedItem.fk_color"
                                    color="blue darken-4"
                                    class="caption"
                                    autocomplete="off"
                                    clearable
                                    label="Elija el color"
                                    outlined
                                    dense
                                    no-data-text="No hay datos disponible"
                                >
                                </v-autocomplete>
                            </v-col>

                            <v-col
                                cols="12"
                                sm="6"
                                md="4"
                            >
                                <v-text-field
                                    v-model="editedItem.numero_serie"
                                    color="blue darken-4"
                                    class="caption"
                                    autocomplete="off"
                                    clearable
                                    label="Número de serie"
                                    outlined
                                    dense
                                >
                                </v-text-field>
                            </v-col>
                        </v-row>
                     </v-form>
                 </v-container>
             </v-card-text>

             <v-card-actions>
                 <v-spacer></v-spacer>

                 <v-tooltip top>
                     <template v-slot:activator="{on, attrs}">
                        <v-btn
                            text
                            color="blue darken-4"
                            v-on="on"
                            v-bind="attrs"
                        >
                            cancelar
                            <v-icon class="mx-1" color="red">close</v-icon>
                        </v-btn>
                     </template>
                     <span>{{spanCancelar}}</span>
                 </v-tooltip>

                 <v-tooltip top>
                     <template v-slot:activator="{on, attrs}">
                    <v-btn
                        text
                        color="blue darken-4"
                        v-on="on"
                        v-bind="attrs"
                    >
                        registrar
                        <v-icon class="mx-1" color="success">beenhere</v-icon>
                    </v-btn>
                     </template>
                     <span>{{spanRegistrar}}</span>

                 </v-tooltip>

              
             </v-card-actions>
          </v-card>

       </v-container>
   </v-app>
</template>
<script>
export default {
    data () { 
        return {
            editedTitulo:1,
            titulo: -1,
            editedItem:
            { 
                numero_activo:'',
                descripcion:'',
                codigo_barra:'',
                fk_color:'',
                numero_serie:''
            }
        }
    },

    computed: {
        formTitulo () { 
            return this.editedTitulo === 1 ? 'agregar detalles de artículo' : ''
        },

        spanCodigoQR () { 
            return this.editedTitulo === 1 ? 'Código QR' : ''
        },

        spanDetalles () { 
            return this.titulo === -1 ? 'detalles de artículos' : ''
        },

        spanCancelar () {
            return this.titulo === -1 ? 'Cancelar registro' : ''
        },

        spanRegistrar () { 
            return this.titulo === -1 ? 'Registrar detalles' : ''
        }
    }
}
</script>
<style>
#codigoQR { 
    border: 2px solid #06285F;
}

#spancodigo { 
    margin-left: 160px;

}
</style>