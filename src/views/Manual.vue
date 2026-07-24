<template>
   <v-app  style="background:#ECEFF1;">
       <v-container>
           <v-card class="mt-10">
                <v-toolbar height="100" flat class="elevation-1">
                    <v-toolbar-title class="text-h6 mx-auto">{{titulo.toUpperCase()}}</v-toolbar-title>
                </v-toolbar>
                <v-card-text>
                
                    <v-tabs vertical class="mt-5">
                        <v-tab>
                        <v-btn
                            color="blue darken-4"
                            text
                            @click="e6 = 1"
                        >
                           1. información
                        </v-btn>
                        </v-tab>

                        <v-btn
                            color="blue darken-4"
                            text
                            @click="e6 = 2"
                        >
                            2. parametros
                        </v-btn>



                        <v-tab-item>
                                
                        <v-stepper
                            v-model="e6"
                            vertical
                        >
                            <v-stepper-step
                            :complete="e6 > 1"
                            step="1"
                            >
                            Información del manual de uso
                            </v-stepper-step>

                            <v-stepper-content step="1">
                            <v-card
                                class="elevation-0"
                                height="200px"
                            >
                                <v-card-text>
                                     <h3 class="text-h7 mt-3">INSTRUCCIONES DE USO DEL SISTEMA</h3>
                                     <p class="mt-2"> 1.1 En este manual de instruciones mostraremos el uso del <strong>Sistema de Inventario de control e insumos.</strong></p>
                                </v-card-text>
                            </v-card>
                            </v-stepper-content>

                            <v-stepper-step
                            :complete="e6 > 2"
                            step="2"
                            >
                           Parametros
                            </v-stepper-step>

                            <v-stepper-content step="2">
                            <v-card
                              class="elevation-0"
                            >
                                <v-card-text>
                                  <div class="text-center">
                                    <h3>Manual de uso de parametros</h3>
                                  </div>
                                   <p class="mt-3">En esta pestaña mostraremos el uso de los parametros del menu principal.</p>
                                   <p><strong>2.1 Marcas - "Para registrar marcas"</strong></p>
                                   <p>{{textoRegistrarMarca}}</p>
                                   <img :src="require('../assets/crearMarca.png')"/>

                                   <p><strong>2.1.1 Editar marcas</strong></p>
                                   <p>{{textoEditarMarcas}} <v-icon small>edit</v-icon> {{textoEditarMarca2}}</p>

                                   <img :src="require('../assets/editarMarca.png')"/>

                                   <p>{{textoEditarMarca3}}</p>
                                   <h3><strong>Advertencia</strong>:</h3>
                                   <p class="mt-3">{{existeMarca}}</p>

                                   <img :src="require('../assets/existeMarca.png')"/>
                                </v-card-text>
                            </v-card>
                            
                            </v-stepper-content>


                        
                        </v-stepper>
                        </v-tab-item>
                    </v-tabs>

             
                </v-card-text>
           </v-card>
         
        
       </v-container>
   </v-app>
</template>
<script>
export default {
    data () { 
        return { 
            editedTitulo:-1,
             e6: 1,
             editedItem:{ 
                 textoRegistrarMarca:'prueba'
             }
           

        }
    },

    computed: {
        titulo () { 
            return this.editedTitulo === -1 ? 'manual de uso' : ''
        },

        textoRegistrarMarca () { 
            return this.editedTitulo === -1 ? 'Para registrar marca, ir al menu principal, despues ir a la pestaña parametros, luego hacer click en en la pestaña marcas, escribes el nombre de la marca y hacer click en el boton crear.' : ''
        },

        textoEditarMarcas () { 
            return this.editedTitulo === -1 ? 'Para editar una marca, ir al menu principal, despues ir a la pestaña parametros, luego hacer click en la pestaña marcas, ir a la tabla de registros en la columna acciones hacer click en el boton ' :''
        },

        textoEditarMarca2 () { 
            return this.editedTitulo === -1 ? ', luego se ejecutara la siguiente pantalla:' : ''
        },

        textoEditarMarca3 () { 
            return this.editedTitulo === -1 ? 'Para reemplazar el nombre de la marca, hacer click en guardar y si no deseas modificar hacer click en el boton cancelar.' : ''
        },

        existeMarca () { 
            return this.editedTitulo === -1 ? 'Si al registrar o editar una marca ya existente, se mostrara el siguiente mensaje despues que ejecutas la acción, para quitar el mensaje, hacer click en el boton OK.' : ''
        }
    },
}
</script>